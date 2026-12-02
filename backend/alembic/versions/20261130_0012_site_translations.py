"""Translation catalog, no destructive changes to existing text tables."""
from alembic import op
import sqlalchemy as sa
revision = "0012_site_translations"
down_revision = "0011_structure"
branch_labels = None
depends_on = None

def upgrade():
    op.create_table("site_translations",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("namespace", sa.String(80), nullable=False),
        sa.Column("content_key", sa.String(250), nullable=False),
        sa.Column("locale", sa.String(10), nullable=False),
        sa.Column("text", sa.Text(), nullable=False),
        sa.Column("status", sa.String(20), nullable=False),
        sa.Column("source_locale", sa.String(10), nullable=False, server_default="ru"),
        sa.Column("updated_by", sa.Integer(), sa.ForeignKey("admin_users.id", ondelete="SET NULL")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("namespace", "content_key", "locale", name="uq_site_translation_key_locale"),
        sa.CheckConstraint("locale IN ('ru','ky','en','zh-CN')", name="ck_site_translation_locale"),
        sa.CheckConstraint("status IN ('draft','approved')", name="ck_site_translation_status"),
    )
    op.create_index("ix_site_translations_locale", "site_translations", ["locale", "status"])

def downgrade():
    op.drop_index("ix_site_translations_locale", table_name="site_translations")
    op.drop_table("site_translations")
