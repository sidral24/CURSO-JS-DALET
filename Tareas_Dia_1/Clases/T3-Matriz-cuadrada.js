"use strict";
let matriz = [[], [], [], []];

matriz[0][0] = 1;
matriz[0][1] = 2;
matriz[0][2] = 3;
matriz[0][3] = 4;

matriz[1][0] = 1;
matriz[1][1] = 2;
matriz[1][2] = 3;
matriz[1][3] = 4;

matriz[2][0] = 1;
matriz[2][1] = 2;
matriz[2][2] = 3;
matriz[2][3] = 4;

matriz[3][0] = 1;
matriz[3][1] = 2;
matriz[3][2] = 3;
matriz[3][3] = 4;

class Suma {
  constructor(matriz) {
    this._matriz = matriz;
  }
  get matriz() {
    return this._matriz;
  }
  set matriz(matriz) {
    this._matriz = matriz;
  }
  suma() {
    let res = 0;
    for (let r = 0; r < this._matriz.length; r++) {
      for (let c = 0; c < this._matriz[r].length; c++) {
        res += this._matriz[r][c];
      }
    }
    return res;
  }
}

let suma = new Suma(matriz);
console.log(
  `el resultado de la suma de los datos de la matriz es: ${suma.suma()}`,
);
