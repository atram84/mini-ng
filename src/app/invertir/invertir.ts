import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-invertir',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invertir.html'
})
export class InvertirArrVisualComponent {
  entrada = '1, 2, 3, 4, 5, 6';
  resultado: number[] = [];

  get entradaTokens(): string[] {
    return this.entrada
      .split(',')
      .map(s => s.trim())
      .filter(s => s !== '');
  }

  private toNumberArray(tokens: string[]): number[] {
    return tokens
      .map(s => Number(s.replace(',', '.')))
      .filter(n => Number.isFinite(n));
  }

  invertirArr(arr: number[]): number[] {
    const resul: number[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
      resul.push(arr[i]);
    }
    return resul;
  }

  onInvertirClick(): void {
    const nums = this.toNumberArray(this.entradaTokens);
    this.resultado = this.invertirArr(nums);
  }
}
