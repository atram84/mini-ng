import { Routes } from '@angular/router';
import { NumberTool } from './number-tool/number-tool';
import { PruebasNumeros } from './pruebas-numeros/pruebas-numeros';
import { InvertirArrVisualComponent  } from './invertir/invertir';
import { HomeComponent } from './home-component/home-component';



export const routes: Routes = [

  { path: 'tools', component: NumberTool},

   { path: 'numeros', component: PruebasNumeros},

   { path: 'invertir', component: InvertirArrVisualComponent },

   { path: '', component: HomeComponent }

];
