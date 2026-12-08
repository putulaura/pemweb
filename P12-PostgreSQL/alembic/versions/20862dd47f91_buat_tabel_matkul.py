"""buat tabel matkul

Revision ID: 20862dd47f91
Revises: 
Create Date: 2026-12-08 13:34:48.477737

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '20862dd47f91'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
    """Upgrade schema."""
    op.create_table(
        "matkul",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("kode", sa.String(length=12), nullable=False),
        sa.Column("nama", sa.Text(), nullable=False),
        sa.Column("sks", sa.Integer(), nullable=False),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("kode")
    )
    op.create_check_constraint(
        "ck_matkul_sks",
        "matkul",
        "sks BETWEEN 1 AND 6"
    )

def downgrade() -> None:
    """Downgrade schema."""
    op.drop_table("matkul")
