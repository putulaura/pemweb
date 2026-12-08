from sqlalchemy import select
from app.database import Session, engine
from app.models import Matkul

with Session(engine) as db:
    matkul_baru = db.scalar(
        select(Matkul).where(Matkul.kode == "IF25-21111")
    )

    if matkul_baru is None:
        db.add(Matkul(
            kode="IF25-21111",
            nama="Pemrograman Python",
            sks=3
        ))
        db.commit()
        print("Mata kuliah berhasil ditambahkan.")
    else:
        print("Mata kuliah sudah ada, data tetap tersimpan.")

    hasil = db.scalars(
        select(Matkul)
        .where(Matkul.sks == 3)
        .order_by(Matkul.nama)
    )

    for matkul in hasil:
        print(matkul.nama)