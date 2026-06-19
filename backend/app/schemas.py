from pydantic import BaseModel, EmailStr
from typing import Optional, List


# ---- Auth ----
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---- Products ----
class ProductOut(BaseModel):
    id: int
    name: str
    category: str
    price: float
    compare_at_price: Optional[float] = None
    description: Optional[str] = None
    image_url: str
    fabric: Optional[str] = None
    sizes: Optional[str] = None
    is_new: int
    stock: int

    class Config:
        from_attributes = True


# ---- Cart ----
class CartItemCreate(BaseModel):
    product_id: int
    size: Optional[str] = None
    quantity: int = 1


class CartItemUpdate(BaseModel):
    quantity: int


class CartItemOut(BaseModel):
    id: int
    product: ProductOut
    size: Optional[str] = None
    quantity: int

    class Config:
        from_attributes = True


class CartSummary(BaseModel):
    items: List[CartItemOut]
    subtotal: float
    item_count: int
