import { Component, OnInit } from '@angular/core';
import { Producto } from '../../../models/producto';
import { Carritoservice } from '../../servicios/carrito';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit{
  carrito:Producto[]=[]
  constructor(
    private carritoService:Carritoservice
  ){}

  ngOnInit(){
  this.carrito =this.carritoService.obtenerProductos();
  }
  aumentar(id: number){
  this.carritoService.aumentarStock(id);
  }
  disminuir(id: number){
  this.carritoService.disminuirStock(id);
  }
  eliminar(id:number){
    this.carritoService.eliminarProducto(id);
    this.carrito=this.carritoService.obtenerProductos()
  }
}
