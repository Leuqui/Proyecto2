import { Routes } from '@angular/router';
import { Contacto } from './paginas/contacto/contacto';
import { Inicio } from './paginas/inicio/inicio';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Productos } from './paginas/productos/productos';
import { Carrito } from './compartidos/carrito/carrito';
import { Fav } from './compartidos/fav/fav';
import { InicioSesion } from './auth/inicio-sesion/inicio-sesion';
import { Registro } from './auth/registro/registro';

export const routes: Routes = [
    //Redirigirse al inicio al abrir la página
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    //Ponemos las rutas de acceso 
    {path:'contacto', component:Contacto},
    {path:'inicio', component:Inicio},
    {path:'ofertas', component:Ofertas},
    {path:'productos', component:Productos},

    {path:'carrito', component:Carrito},
    {path:'fav', component:Fav},

    {path:'inicio-sesion', component:InicioSesion},
    {path:'registro', component:Registro},

    {path:'**', redirectTo:'inicio'}
];
