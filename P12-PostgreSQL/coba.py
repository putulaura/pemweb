from sqlalchemy import select
from app.database import Session, engine
from app.models import Matkul

with Session(engine) as db:
    hasil = db.scalars(
        select(Matkul)
        .where(Matkul.sks == 3)
        .order_by(Matkul.nama)
    )

    for matkul in hasil:
        print(matkul.nama)