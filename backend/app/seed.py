"""
Run with: python -m app.seed
Populates the database with sample VELA fashion products.
Images are sourced from Unsplash (free-to-use placeholder fashion photography).
"""
from .database import SessionLocal, engine, Base
from . import models

Base.metadata.create_all(bind=engine)

PRODUCTS = [
    {
        "name": "Obsidian Wool Coat",
        "category": "Outerwear",
        "price": 18999,
        "compare_at_price": 23999,
        "description": "A floor-grazing silhouette cut from double-faced wool. Structured shoulders, horn buttons, lined in midnight silk.",
        "image_url": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
        "fabric": "100% Virgin Wool",
        "sizes": "XS,S,M,L,XL",
        "is_new": 1,
        "stock": 12,
    },
    {
        "name": "Ivory Silk Slip Dress",
        "category": "Dresses",
        "price": 9499,
        "compare_at_price": None,
        "description": "Bias-cut silk that moves like water. Adjustable straps, a cowl back, finished with a hand-rolled hem.",
        "image_url": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
        "fabric": "100% Mulberry Silk",
        "sizes": "XS,S,M,L",
        "is_new": 1,
        "stock": 8,
    },
    {
        "name": "Tailored Wide-Leg Trouser",
        "category": "Bottoms",
        "price": 6999,
        "compare_at_price": None,
        "description": "High-waisted and razor-pleated, in a heavyweight crepe that holds its line from desk to dinner.",
        "image_url": "https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=800&q=80",
        "fabric": "Crepe Blend",
        "sizes": "26,28,30,32,34",
        "is_new": 0,
        "stock": 20,
    },
    {
        "name": "Bronze Satin Camisole",
        "category": "Tops",
        "price": 4299,
        "compare_at_price": 5499,
        "description": "Liquid satin in a warm bronze tone. Cut close to the body with delicate adjustable straps.",
        "image_url": "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
        "fabric": "Satin Viscose",
        "sizes": "XS,S,M,L",
        "is_new": 0,
        "stock": 15,
    },
    {
        "name": "Charcoal Leather Trench",
        "category": "Outerwear",
        "price": 24999,
        "compare_at_price": None,
        "description": "Buttery lambskin in deep charcoal. A modern trench silhouette with a belted waist and storm flap.",
        "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
        "fabric": "Genuine Lambskin Leather",
        "sizes": "S,M,L,XL",
        "is_new": 1,
        "stock": 6,
    },
    {
        "name": "Vintage Wash Denim Jacket",
        "category": "Outerwear",
        "price": 5999,
        "compare_at_price": None,
        "description": "Heavyweight selvedge denim, stone-washed for a lived-in finish. Cropped and boxy.",
        "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
        "fabric": "100% Cotton Selvedge Denim",
        "sizes": "XS,S,M,L,XL",
        "is_new": 0,
        "stock": 18,
    },
    {
        "name": "Emerald Velvet Blazer",
        "category": "Outerwear",
        "price": 13499,
        "compare_at_price": 15999,
        "description": "Single-breasted and richly textured. Velvet that catches the light differently with every movement.",
        "image_url": "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=800&q=80",
        "fabric": "Cotton Velvet",
        "sizes": "XS,S,M,L",
        "is_new": 1,
        "stock": 10,
    },
    {
        "name": "Draped Jersey Midi Skirt",
        "category": "Bottoms",
        "price": 4999,
        "compare_at_price": None,
        "description": "Soft matte jersey that drapes close at the hip and flares gently at the hem. Elastic waistband.",
        "image_url": "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=800&q=80",
        "fabric": "Viscose Jersey",
        "sizes": "XS,S,M,L,XL",
        "is_new": 0,
        "stock": 22,
    },
    {
        "name": "Cream Cashmere Turtleneck",
        "category": "Tops",
        "price": 8499,
        "compare_at_price": None,
        "description": "Featherweight cashmere knit in undyed cream. A wardrobe staple built to outlast every season.",
        "image_url": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
        "fabric": "100% Cashmere",
        "sizes": "XS,S,M,L",
        "is_new": 0,
        "stock": 14,
    },
]


def seed():
    db = SessionLocal()
    try:
        if db.query(models.Product).count() > 0:
            print("Products already exist, skipping seed.")
            return
        for p in PRODUCTS:
            db.add(models.Product(**p))
        db.commit()
        print(f"Seeded {len(PRODUCTS)} products.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
