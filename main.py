from fastapi import FastAPI
from fastapi.responses import FileResponse
import sqlite3, os


app = FastAPI()
DB_NAME = "carrito.db"


#Creo tablas
conn = sqlite3.connect(DB_NAME)
c = conn.cursor()
c.execute("CREATE TABLE IF NOT EXISTS clientes(id INTEGER PRIMARY KEY, nombre TEXT, email TEXT)")
c.execute("CREATE TABLE IF NOT EXISTS productos(id INTEGER PRIMARY KEY, nombre TEXT, precio REAL, imagen TEXT)")
c.execute("CREATE TABLE IF NOT EXISTS pedidos(id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, cantidad INTEGER, total REAL, FOREIGN KEY(cliente_id) REFERENCES clientes(id), FOREIGN KEY(producto_id) REFERENCES productos(id))")
conn.commit()

c.execute("SELECT COUNT(*) FROM productos")
if c.fetchone()[0] == 0:
    productos = [
        ("Producto 1", 10.5, "https://picsum.photos/seed/1/200"),
        ("Producto 2", 15.0, "https://picsum.photos/seed/2/200"),
        ("Producto 3", 20.0, "https://picsum.photos/seed/3/200"),
        ("Producto 4", 25.0, "https://picsum.photos/seed/4/200"),
        ("Producto 5", 30.0, "https://picsum.photos/seed/5/200"),
]
    
#Inserto los 5 productos si no existen
c.executemany("INSERT INTO productos(nombre, precio, imagen) VALUES(?,?,?)", productos)
conn.commit()
conn.close()


@app.get("/")
def home():
    return FileResponse("index.html")