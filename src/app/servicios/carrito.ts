import { Injectable } from '@angular/core';
import { Producto } from '../../models/producto';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Carritoservice {
  carrito:Producto[]=[]
  
  agregarProducto(p:Producto){
    const existe = this.carrito.find(prod=> prod.id === p.id)
    if(existe){
      p.stock++
    }else{
      this.carrito.push(p)
    }
  }
  obtenerProductos(){
    return this.carrito
  }
  aumentarStock(id: number){
  const producto = this.carrito.find(p => p.id === id);
    if(producto){
    producto.stock++;
    }
  }

  disminuirStock(id: number) {
    const producto = this.carrito.find(p => p.id === id);
      if(producto && producto.stock>=1){
        producto.stock--;
      }else{
        this.carrito  = this.carrito.filter(p => p.id !== id)
      }
      
      
  }

  eliminarProducto(id: number) {
    this.carrito =
      this.carrito.filter(p => p.id !== id);
  }

}
