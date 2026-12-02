"""Translation catalog. Only CCR edits/approves; public sees approved entries."""
import json
import os
import urllib.error
import urllib.request
from datetime import datetime, timezone
from urllib.parse import urlparse
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import select
from .admin_security import DB, CurrentAdmin
from .translation_models import SiteTranslation

router = APIRouter(prefix="/translations", tags=["translations"])
LOCALES = {"ru", "ky", "en", "zh-CN"}
LANG_CODES = {"ru":"ru", "ky":"ky", "en":"en", "zh-CN":"zh"}

class SaveTranslation(BaseModel):
    model_config = ConfigDict(extra="forbid")
    namespace: str = Field(min_length=1, max_length=80, pattern=r"^[a-z0-9][a-z0-9_.-]*$")
    key: str = Field(min_length=1, max_length=250, pattern=r"^[a-zA-Z0-9][a-zA-Z0-9_.:-]*$")
    locale: str
    text: str = Field(min_length=1, max_length=50000)
    approve: bool = False

class TranslateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    text: str = Field(min_length=1, max_length=15000)
    source: str = "ru"
    target: str

def _ccr(user):
    if user.role != "ccr":
        raise HTTPException(status_code=403, detail="Only CCR can manage translations")

def _json(item):
    return {"namespace":item.namespace,"key":item.content_key,"locale":item.locale,
            "text":item.text,"status":item.status,"updatedAt":item.updated_at.isoformat()}

@router.get("/public")
def public_catalog(db: DB, namespace: str = Query(min_length=1, max_length=80), locale: str = "ru"):
    if locale not in LOCALES: raise HTTPException(422,"Unsupported locale")
    rows = db.scalars(select(SiteTranslation).where(SiteTranslation.namespace == namespace,
                         SiteTranslation.locale == locale,SiteTranslation.status == "approved")).all()
    return {row.content_key:row.text for row in rows}

@router.get("/admin")
def admin_catalog(db: DB, user: CurrentAdmin, namespace: str | None = None):
    _ccr(user)
    stmt = select(SiteTranslation).order_by(SiteTranslation.namespace, SiteTranslation.content_key, SiteTranslation.locale)
    if namespace: stmt = stmt.where(SiteTranslation.namespace == namespace)
    return [_json(r) for r in db.scalars(stmt.limit(5000)).all()]

@router.post("/admin")
def save_translation(body: SaveTranslation, db: DB, user: CurrentAdmin):
    _ccr(user)
    if body.locale not in LOCALES: raise HTTPException(422,"Unsupported locale")
    value = body.text.strip()
    if not value: raise HTTPException(422,"Empty translation")
    entry = db.scalar(select(SiteTranslation).where(SiteTranslation.namespace == body.namespace,
                SiteTranslation.content_key == body.key,SiteTranslation.locale == body.locale).with_for_update())
    if not entry:
        entry = SiteTranslation(namespace=body.namespace,content_key=body.key,locale=body.locale,text=value)
        db.add(entry)
    entry.text=value
    entry.status="approved" if body.approve else "draft"
    entry.updated_by=user.id
    entry.updated_at=datetime.now(timezone.utc)
    db.commit()
    return _json(entry)

@router.post("/auto")
def auto_translate(body: TranslateRequest, user: CurrentAdmin):
    _ccr(user)
    if body.source not in LOCALES or body.target not in LOCALES: raise HTTPException(422,"Unsupported locale")
    if body.source == body.target: return {"translatedText": body.text, "provider":"identity"}
    endpoint = os.environ.get("BSU_TRANSLATE_API_URL", "").strip()
    if not endpoint:
        raise HTTPException(503,"Автоперевод не настроен: задайте BSU_TRANSLATE_API_URL (LibreTranslate API)")
    url=urlparse(endpoint)
    if url.scheme != "https" and not (url.scheme == "http" and url.hostname in ("127.0.0.1","localhost")):
        raise HTTPException(503,"Only HTTPS or loopback translation service allowed")
    if url.username or url.password or url.fragment or url.query:
        raise HTTPException(503,"Invalid configured translation service URL")
    payload={"q":body.text,"source":LANG_CODES[body.source],"target":LANG_CODES[body.target],"format":"text"}
    api_key=os.environ.get("BSU_TRANSLATE_API_KEY", "").strip()
    if api_key: payload["api_key"]=api_key
    req=urllib.request.Request(endpoint, data=json.dumps(payload).encode("utf-8"),
                               headers={"Content-Type":"application/json","Accept":"application/json"},method="POST")
    try:
        with urllib.request.urlopen(req, timeout=35) as response:
            data=json.loads(response.read(250000).decode("utf-8"))
    except (urllib.error.URLError,TimeoutError,ValueError) as exc:
        raise HTTPException(502,"Сервис перевода недоступен или вернул ошибку") from exc
    value=data.get("translatedText") if isinstance(data,dict) else None
    if not isinstance(value,str) or not value.strip():raise HTTPException(502,"Некорректный ответ переводчика")
    return {"translatedText":value,"provider":"libretranslate","reviewRequired":True}
