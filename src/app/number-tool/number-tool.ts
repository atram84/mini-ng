// number-tool.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-number-tool',
  standalone: true,           // <- ahora es standalone
  imports: [FormsModule],     // <- necesario para ngModel
  templateUrl: './number-tool.html',
  styleUrls: ['./number-tool.css'],
})
export class NumberTool {
  n: number = 5;
  resultado: number = 0;
  duplicar() {
    this.resultado = this.n * 2;
  }

  primosArray(arr: number[]): number[] {
    const primos: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] <= 1) continue;
      let esPrimo = true;
      for (let j = 2; j < arr[i]; j++) {
        if (arr[i] % j === 0) {
          esPrimo = false;
          break;
        }
      }
      if (esPrimo) primos.push(arr[i]);
    }
    return primos;
  }

      inputArray: string = '';
      primos: number[] = [];


    mostrarPrimos() {
      const lista = this.inputArray.split(' ').map(n => +n.trim());
      this.primos = this.primosArray(lista);
    }

      numeros: number[] = [];
        limite: string = '';
        contarHastaN() {
        this.numeros = [];
        const n = +this.limite;
        for (let i = 1; i <= n; i++) {
          this.numeros.push(i);
        }
      }
      }






