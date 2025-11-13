import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pruebas-numeros',
  standalone: true, // 👈 importante para componentes sin módulo
  imports: [FormsModule],
  templateUrl: './pruebas-numeros.html',
  styleUrls: ['./pruebas-numeros.css'],
})
export class PruebasNumeros {
  // 🔹 Propiedades de los inputs y resultados
  inputArray: string = '';
  inputMax: string = '';
  inputInverArr: string = '';

  pares: number[] = [];
  contador: number = 0;
  maximoNum: number | null = null;
  inverArr : string = '';
  // 🔹 Convierte texto a array de números limpio
  private convertirAArray(texto: string): number[] {
    return texto
      .split(',')
      .map(n => +n.trim())
      .filter(n => !Number.isNaN(n)); // elimina vacíos o letras
  }

  // 🔹 Mostrar pares
  mostrarPares(arr: number[]): void {
    this.pares = arr.filter(num => num % 2 === 0);
  }

  procesarPares(): void {
    const arr = this.convertirAArray(this.inputArray);
    this.mostrarPares(arr);
  }

  // 🔹 Contar pares
  contarParesDe(arr: number[]): number {
    return arr.filter(num => num % 2 === 0).length;
  }

  onContarClick(): void {
    const numeros = this.convertirAArray(this.inputArray);
    this.contador = this.contarParesDe(numeros);
  }

  // 🔹 Número máximo
  numeroMaximo(arr: number[]): number {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > max) max = arr[i];
    }
    return max;
  }

  procesarMaximo(): void {
    const arr = this.convertirAArray(this.inputMax);
    if (arr.length > 0) this.maximoNum = this.numeroMaximo(arr);
    else this.maximoNum = null;
  }




}
