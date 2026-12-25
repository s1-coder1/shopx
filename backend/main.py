import os, uuid, hashlib, hmac
from dotenv import load_dotenv
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from jose import jwt, JWTError
from pydantic import BaseModel, EmailStr
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, func, inspect, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import declarative_base, sessionmaker, Session

BASE = Path(__file__).resolve().parent
load_dotenv(BASE / ".env")
UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", str(BASE / "uploads")))
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{BASE / 'shopx.db'}")
SECRET_KEY = os.getenv("SECRET_KEY", "change-this-secret-key-before-production")
ALLOWED_ORIGINS = [origin.strip() for origin in os.getenv("ALLOWED_ORIGINS", "").split(",") if origin.strip()]
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")
ALGORITHM = "HS256"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {})
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(20), default="user", nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(180), nullable=False)
    price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False, default=0)
    category = Column(String(80), nullable=False, default="")
    image = Column(String(500), nullable=True)
    description = Column(String(1000), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)
with engine.begin() as connection:
    product_columns = {column["name"] for column in inspect(connection).get_columns("products")}
    if "category" not in product_columns:
        connection.execute(text("ALTER TABLE products ADD COLUMN category VARCHAR(80) NOT NULL DEFAULT ''"))
app = FastAPI(title="ShopX API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=ALLOWED_ORIGINS, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

def hash_password(password: str) -> str:
    salt = os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 180000)
    return salt.hex() + "$" + digest.hex()

def verify_password(password: str, stored: str) -> bool:
    try:
        salt_hex, digest_hex = stored.split("$", 1)
        digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt_hex), 180000)
        return hmac.compare_digest(digest.hex(), digest_hex)
    except (AttributeError, TypeError, ValueError):
        return False

def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

def user_dict(user: User):
    return {"id": user.id, "name": user.name, "email": user.email, "role": user.role}

def product_dict(p: Product):
    return {"id": p.id, "name": p.name, "price": p.price, "quantity": p.quantity, "category": p.category, "image": p.image, "description": p.description, "created_at": p.created_at.isoformat() if p.created_at else None}

def make_token(user: User):
    return jwt.encode({"sub": str(user.id), "role": user.role, "exp": datetime.now(timezone.utc) + timedelta(days=7)}, SECRET_KEY, algorithm=ALGORITHM)

def current_user(token: str = None, db: Session = Depends(get_db)):
    # OAuth-style bearer parsing is handled by the dependency below.
    raise RuntimeError("Use authenticated dependency")
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
bearer = HTTPBearer(auto_error=False)
def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(bearer), db: Session = Depends(get_db)):
    if not credentials: raise HTTPException(status_code=401, detail="Tizimga kiring")
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        uid = int(payload.get("sub"))
    except (JWTError, TypeError, ValueError): raise HTTPException(status_code=401, detail="Sessiya yaroqsiz yoki muddati tugagan")
    user = db.query(User).filter(User.id == uid).first()
    if not user: raise HTTPException(status_code=401, detail="Foydalanuvchi topilmadi")
    return user

def admin_only(user: User = Depends(get_current_user)):
    if user.role != "admin": raise HTTPException(status_code=403, detail="Bu amal faqat admin uchun")
    return user

class RegisterIn(BaseModel):
    name: str
    email: EmailStr
    password: str
class LoginIn(BaseModel):
    email: EmailStr
    password: str
class ProfileUpdateIn(BaseModel):
    name: str
    email: EmailStr
class PasswordChangeIn(BaseModel):
    current_password: str
    new_password: str

@app.on_event("startup")
def seed_admin():
    if not ADMIN_EMAIL or not ADMIN_PASSWORD:
        return
    db = SessionLocal()
    try:
        admin = db.query(User).filter(User.email == ADMIN_EMAIL.lower()).first()
        if not admin:
            db.add(User(name="ShopX Admin", email=ADMIN_EMAIL.lower(), password_hash=hash_password(ADMIN_PASSWORD), role="admin")); db.commit()
        elif not verify_password(ADMIN_PASSWORD, admin.password_hash):
            admin.password_hash = hash_password(ADMIN_PASSWORD)
            admin.role = "admin"
            db.commit()
    finally: db.close()

@app.get("/api/health")
def health(): return {"status": "ok", "app": "ShopX"}

@app.post("/api/auth/register")
def register(data: RegisterIn, db: Session = Depends(get_db)):
    if len(data.password) < 6: raise HTTPException(status_code=400, detail="Parol kamida 6 ta belgidan iborat bo‘lsin")
    name = data.name.strip()
    if not name: raise HTTPException(status_code=400, detail="Ism bo‘sh bo‘lishi mumkin emas")
    if len(name) > 120: raise HTTPException(status_code=400, detail="Ism 120 belgidan oshmasin")
    email = data.email.lower()
    if db.query(User).filter(User.email == email).first(): raise HTTPException(status_code=409, detail="Bu email allaqachon ro‘yxatdan o‘tgan")
    user = User(name=name, email=email, password_hash=hash_password(data.password), role="user")
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Bu email allaqachon ro‘yxatdan o‘tgan")
    db.refresh(user)
    return {"access_token": make_token(user), "token_type": "bearer", "user": user_dict(user)}

@app.post("/api/auth/login")
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email.lower()).first()
    if not user or not verify_password(data.password, user.password_hash): raise HTTPException(status_code=401, detail="Email yoki parol noto‘g‘ri")
    return {"access_token": make_token(user), "token_type": "bearer", "user": user_dict(user)}

@app.get("/api/auth/me")
def me(user: User = Depends(get_current_user)): return user_dict(user)

@app.put("/api/auth/me")
def update_me(data: ProfileUpdateIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    name = data.name.strip()
    if not name: raise HTTPException(status_code=400, detail="Ism bo‘sh bo‘lishi mumkin emas")
    if len(name) > 120: raise HTTPException(status_code=400, detail="Ism 120 belgidan oshmasin")
    user.name = name
    user.email = data.email.lower()
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Bu email allaqachon ro‘yxatdan o‘tgan")
    db.refresh(user)
    return user_dict(user)

@app.post("/api/auth/change-password")
def change_password(data: PasswordChangeIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    if not verify_password(data.current_password, user.password_hash):
        raise HTTPException(status_code=400, detail="Joriy parol noto‘g‘ri")
    if len(data.new_password) < 6:
        raise HTTPException(status_code=400, detail="Parol kamida 6 ta belgidan iborat bo‘lsin")
    user.password_hash = hash_password(data.new_password)
    db.commit()
    return {"message": "Parol yangilandi"}

@app.get("/api/categories")
def list_categories(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    rows = db.query(Product.category).filter(Product.category != "").distinct().order_by(Product.category).all()
    return [row[0] for row in rows]

@app.get("/api/products")
def list_products(search: str = "", category: str = "", db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    q = db.query(Product)
    if search.strip(): q = q.filter(Product.name.ilike(f"%{search.strip()}%"))
    if category.strip(): q = q.filter(Product.category == category.strip())
    return [product_dict(p) for p in q.order_by(Product.created_at.desc()).all()]

@app.get("/api/products/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    p = db.query(Product).filter(Product.id == product_id).first()
    if not p: raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    return product_dict(p)

@app.post("/api/products")
def create_product(name: str = Form(...), price: float = Form(...), quantity: int = Form(...), description: str = Form(""), category: str = Form(""), image: Optional[UploadFile] = File(None), db: Session = Depends(get_db), admin: User = Depends(admin_only)):
    if price < 0 or quantity < 0: raise HTTPException(status_code=400, detail="Narx va miqdor manfiy bo‘lishi mumkin emas")
    category = category.strip()
    if len(category) > 80: raise HTTPException(status_code=400, detail="Kategoriya 80 belgidan oshmasin")
    image_url = None
    if image and image.filename:
        ext = Path(image.filename).suffix.lower()
        if ext not in {".jpg", ".jpeg", ".png", ".webp", ".gif"}: raise HTTPException(status_code=400, detail="Rasm JPG, PNG, WEBP yoki GIF bo‘lishi kerak")
        if image.content_type and not image.content_type.startswith("image/"): raise HTTPException(status_code=400, detail="Faqat rasm yuklash mumkin")
        content = image.file.read(5 * 1024 * 1024 + 1)
        if len(content) > 5 * 1024 * 1024: raise HTTPException(status_code=400, detail="Rasm hajmi 5 MB dan oshmasin")
        filename = f"{uuid.uuid4().hex}{ext}"
        (UPLOAD_DIR / filename).write_bytes(content); image_url = f"/uploads/{filename}"
    p = Product(name=name.strip(), price=price, quantity=quantity, category=category, description=description.strip(), image=image_url)
    db.add(p); db.commit(); db.refresh(p)
    return product_dict(p)

@app.put("/api/products/{product_id}")
def update_product(product_id: int, name: str = Form(...), price: float = Form(...), quantity: int = Form(...), description: str = Form(""), category: str = Form(""), image: Optional[UploadFile] = File(None), db: Session = Depends(get_db), admin: User = Depends(admin_only)):
    p = db.query(Product).filter(Product.id == product_id).first()
    if not p: raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    if price < 0 or quantity < 0: raise HTTPException(status_code=400, detail="Narx va miqdor manfiy bo‘lishi mumkin emas")
    category = category.strip()
    if len(category) > 80: raise HTTPException(status_code=400, detail="Kategoriya 80 belgidan oshmasin")
    p.name=name.strip(); p.price=price; p.quantity=quantity; p.category=category; p.description=description.strip()
    if image and image.filename:
        ext=Path(image.filename).suffix.lower()
        if ext not in {".jpg", ".jpeg", ".png", ".webp", ".gif"}: raise HTTPException(status_code=400, detail="Rasm formati noto‘g‘ri")
        if image.content_type and not image.content_type.startswith("image/"): raise HTTPException(status_code=400, detail="Faqat rasm yuklash mumkin")
        content=image.file.read(5 * 1024 * 1024 + 1)
        if len(content)>5*1024*1024: raise HTTPException(status_code=400, detail="Rasm hajmi 5 MB dan oshmasin")
        filename=f"{uuid.uuid4().hex}{ext}"; (UPLOAD_DIR/filename).write_bytes(content); p.image=f"/uploads/{filename}"
    db.commit(); db.refresh(p); return product_dict(p)

@app.delete("/api/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db), admin: User = Depends(admin_only)):
    p=db.query(Product).filter(Product.id==product_id).first()
    if not p: raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    db.delete(p); db.commit(); return {"message":"Mahsulot o‘chirildi"}

@app.get("/api/admin/stats")
def stats(db: Session = Depends(get_db), admin: User = Depends(admin_only)):
    total_products=db.query(func.count(Product.id)).scalar() or 0
    total_qty=db.query(func.coalesce(func.sum(Product.quantity),0)).scalar() or 0
    total_value=db.query(func.coalesce(func.sum(Product.price*Product.quantity),0)).scalar() or 0
    users=db.query(func.count(User.id)).filter(User.role=="user").scalar() or 0
    low_stock=db.query(func.count(Product.id)).filter(Product.quantity>0, Product.quantity<=5).scalar() or 0
    out_stock=db.query(func.count(Product.id)).filter(Product.quantity==0).scalar() or 0
    return {"total_products":total_products,"total_quantity":total_qty,"total_value":round(float(total_value),2),"total_users":users,"low_stock":low_stock,"out_of_stock":out_stock}
