"""Externalized copy and translations. Does not replace legacy text until migrated."""
from datetime import datetime, timezone
from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, UniqueConstraint, Index
from sqlalchemy.orm import Mapped, mapped_column
from .models import Base

class SiteTranslation(Base):
    __tablename__ = "site_translations"
    __table_args__ = (
        UniqueConstraint("namespace", "content_key", "locale", name="uq_site_translation_key_locale"),
        Index("ix_site_translations_locale", "locale", "status"),
    )
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    namespace: Mapped[str] = mapped_column(String(80), nullable=False)
    content_key: Mapped[str] = mapped_column(String(250), nullable=False)
    locale: Mapped[str] = mapped_column(String(10), nullable=False)
    text: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, default="draft")
    source_locale: Mapped[str] = mapped_column(String(10), nullable=False, default="ru")
    updated_by: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, default=lambda:datetime.now(timezone.utc))
