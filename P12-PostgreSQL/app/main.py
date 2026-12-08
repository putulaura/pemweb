from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Depends, HTTPException, Response
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Matkul

app = FastAPI(title="API KRS dengan PostgreSQL")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"], allow_methods=["*"], allow_headers=["*"])

# TODO: GET /matkul dan POST /matkul memakai basis data (409 bila kode sudah ada)
class MatkulIn(BaseModel):
    kode: str = Field(min_length=1)
    nama: str = Field(min_length=1)
    sks: int = Field(gt=0)
    deskripsi: str | None = None


class MatkulOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    kode: str
    nama: str
    sks: int
    deskripsi: str | None = None


@app.get("/matkul", response_model=list[MatkulOut])
def daftar_matkul(
    sks: int | None = None,
    batas: int = 6,
    db: Session = Depends(get_db)
):
    query = select(Matkul)

    if sks is not None:
        query = query.where(Matkul.sks == sks)

    return db.scalars(query.limit(batas)).all()


@app.post("/matkul", status_code=201, response_model=MatkulOut)
def tambah_matkul(matkul: MatkulIn, db: Session = Depends(get_db)):
    data_lama = db.scalar(
        select(Matkul).where(Matkul.kode == matkul.kode)
    )

    if data_lama is not None:
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah tersedia")

    data_baru = Matkul(**matkul.model_dump())
    db.add(data_baru)
    db.commit()
    db.refresh(data_baru)

    return data_baru