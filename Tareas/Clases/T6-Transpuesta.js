"use strict";
let matriz = [[], []],
  matrizT = [];
let res = 0;
let r = matriz.length - 1;

matriz[0][0] = 1;
matriz[0][1] = 2;
matriz[0][2] = 3;
matriz[0][3] = 4;

matriz[1][0] = 1;
matriz[1][1] = 2;
matriz[1][2] = 3;
matriz[1][3] = 4;

class Trasponer {
  constructor(matriz, matrizT) {
    this._matriz = matriz;
    this._matrizT = matrizT;
  }
  get matriz() {
    return this._matriz;
  }
  set matriz(matriz) {
    this._matriz = matriz;
  }

  transponer() {
    for (let c = 0; c < this._matriz[r].length; c++) {
      this._matrizT.push([]);
    }

    for (let r = 0; r < this._matriz.length; r++) {
      for (let c = 0; c < this._matriz[r].length; c++) {
        this._matrizT[c][r] = this._matriz[r][c];
      }
    }
    return this._matrizT;
  }
}

let trans = new Trasponer(matriz, matrizT);
console.log(
  `la matriz original es ${trans.matriz}, su matriz transpuesta es: ${trans.transponer()}`,
);
