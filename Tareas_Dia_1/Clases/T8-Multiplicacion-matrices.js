//multiplicar 2 matrices
"use strict";
let matriz = [[], []],
  matriz2 = [[], [], [], []];

matriz[0][0] = 15;
matriz[0][1] = 22;
matriz[0][2] = 37;
matriz[0][3] = 41;

matriz[1][0] = 19;
matriz[1][1] = 20;
matriz[1][2] = 31;
matriz[1][3] = 44;

matriz2[0][0] = 15;
matriz2[0][1] = 22;

matriz2[1][0] = 37;
matriz2[1][1] = 41;

matriz2[2][0] = 19;
matriz2[2][1] = 20;

matriz2[3][0] = 31;
matriz2[3][1] = 44;

//suponiendo que son matrices regulares

class Multiplicacion {
  constructor(matriz, matriz2) {
    this._matriz = matriz;
    this._matriz2 = matriz2;
  }
  get matriz() {
    return this._matriz;
  }
  set matriz(matriz) {
    this._matriz = matriz;
  }
  get matriz2() {
    return this._matriz2;
  }
  set matriz2(matriz2) {
    this._matriz2 = matriz2;
  }

  multiplicar() {
    let c = this._matriz[0].length,
      r2 = this._matriz2.length,
      suma=0,
      matrizRes=[[],[]];

    if (c == r2) {
      for (let r = 0; r < this._matriz.length; r++) {
        for (let c = 0; c < this._matriz2[r].length; c++) {
          for (let r2 = 0; r2 < this._matriz2.length; r2++) {
            suma += this._matriz[r][r2] * this._matriz2[r2][c];
            matrizRes[r][c] = suma;
          }
          suma = 0;
        }
      }
      return matrizRes;
    } else {
      return console.log("Las matrices no se pueden multiplicar");
    }
  }
}

let multiplicacion = new Multiplicacion(matriz,matriz2);
console.log(multiplicacion.multiplicar());
