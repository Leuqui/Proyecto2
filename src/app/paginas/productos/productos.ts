import { Component } from '@angular/core';
import { Producto } from '../../../models/producto';
import { Favoritos } from '../../servicios/favoritos';
import { Carritoservice } from '../../servicios/carrito';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  /**Inyectamos el servicio */
  constructor(
    private carritoService:Carritoservice
  ){}

  /**Arreglo de productos basado en la interface producto */
  Productos:Producto[]=[
    { id:1,
      nombre:" Enredadera de trompeta",
      descripcion:"Esta es una de las tres más apreciadas, ya que da floraciones en forma de trompeta de un vistoso color rojo anaranjado y muy bonitas.",
      precio:12000,
      stock:1,
      imagen:"assets/enrredadera1.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:true
    },
    { id:2,
      nombre:"Jazmín Azórico",
      descripcion:"Arbusto de hoja perenne, con tallos largos y arqueados, necesita soportes fuertes para trepar. Podar en Otoño luego de la floración, para controlar su tamaño y generar una planta más tupida.",
      precio:28000,
      stock:1,
      imagen:"assets/enrredadera2.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:true
    },
    { id:3,
      nombre:"Bignonia Radicans",
      descripcion:"Una vigorosa trepadora leñosa que crece hasta 10 m, con hojas pinnadas verde medio, follaje caduco. Tiene raices adventicias que facilitan el agarre a paredes o rejas. ",
      precio:12000,
      stock:1,
      imagen:"assets/enrredadera4.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:true
    },
    { id:4,
      nombre:"Jazmín del Cielo",
      descripcion:"Arbusto de hoja perenne, muy ramificado. Si está a pleno sol no descuidar el riego. Se puede conducir como trepadora. Podar luego de la floración para obtener un ejemplar más florífero y compacto.",
      precio:12000,
      stock:1,
      imagen:"assets/enrredadera3.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:false
    },
     { id:5,
      nombre:"Rosa Trepadora",
      descripcion:"Arbustos bien ramificados, de tallos largos arqueados, espinosos, de hojas caducas, que necesitan una estructura de soporte. Podar en Invierno para controlar su tamaño y estimular la floración.",
      precio:28000,
      stock:1,
      imagen:"assets/enrredadera5.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:false
    },
     { id:6,
      nombre:"Hoya Kerrii",
      descripcion:"Planta trepadora de hojas carnosas acorazonadas verde brillante. Necesita un soporte donde trepar. Las flores duran mucho tiempo en la planta. ",
      precio:17000,
      stock:1,
      imagen:"assets/enrredadera6.webp",
      categoria:"Enrredadera",
      disponibilidad:true,
      oferta:false
    },
  ]
  agregarCarrito(p:Producto){
    this.carritoService.agregarProducto(p)
  }

}
