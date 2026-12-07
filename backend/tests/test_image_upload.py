"""Uploaded images are parsed by Pillow only with the allowed decoders."""
from io import BytesIO

import pytest
from fastapi import HTTPException
from PIL import Image

from app.media_router import safe_image


def encode(fmt: str, size=(4, 4)) -> bytes:
    buffer = BytesIO()
    Image.new("RGB", size, "navy").save(buffer, format=fmt)
    return buffer.getvalue()


@pytest.mark.parametrize(("fmt", "mime"), [("JPEG", "image/jpeg"), ("PNG", "image/png"), ("WEBP", "image/webp")])
def test_allowed_formats(fmt, mime):
    assert safe_image(encode(fmt))[0] == mime


@pytest.mark.parametrize("fmt", ["GIF", "BMP", "TIFF"])
def test_other_valid_images_are_rejected(fmt):
    with pytest.raises(HTTPException) as error:
        safe_image(encode(fmt))
    assert error.value.status_code == 415


def test_psd_header_is_never_decoded(monkeypatch):
    # A file that starts like a PSD must not reach the PSD decoder at all.
    from PIL import PsdImagePlugin

    def fail(*args, **kwargs):
        raise AssertionError("PSD decoder must not be called")

    monkeypatch.setattr(PsdImagePlugin.PsdImageFile, "_open", fail)
    with pytest.raises(HTTPException) as error:
        safe_image(b"8BPS" + b"\x00" * 64)
    assert error.value.status_code == 415


def test_size_limits():
    with pytest.raises(HTTPException) as error:
        safe_image(b"")
    assert error.value.status_code == 413
