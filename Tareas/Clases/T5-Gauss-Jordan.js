"use strict";
let matriz = [
  [2, 6, 9],
  [5, 8, 9],
];

class Gauss {
  constructor(matriz) {
    this._matriz = matriz;
  }
  get matriz() {
    return this._matriz;
  }
  set matriz(matriz) {
    this._matriz = matriz;
  }
  gauss() {
    let divisor, restador;

    if (this._matriz[0][0] != 1) {
      divisor = this._matriz[0][0];
      this._matriz[0][0] /= divisor;
      this._matriz[0][1] /= divisor;
      this._matriz[0][2] /= divisor;
    }

    restador = this._matriz[1][0];
    this._matriz[1][0] -= restador * this._matriz[0][0];
    this._matriz[1][1] -= restador * this._matriz[0][1];
    this._matriz[1][2] -= restador * this._matriz[0][2];

    if (this._matriz[1][1] != 1) {
      divisor = this._matriz[1][1];
      this._matriz[1][0] /= divisor;
      this._matriz[1][1] /= divisor;
      this._matriz[1][2] /= divisor;
    }

    restador = this._matriz[0][1];
    this._matriz[0][0] -= restador * this._matriz[1][0];
    this._matriz[0][1] -= restador * this._matriz[1][1];
    this._matriz[0][2] -= restador * this._matriz[1][2];

    return this._matriz;
  }
}

let gauss = new Gauss(matriz);
console.log(
  `El resultado de gauss-jordan es ${gauss.gauss()[0][2]}, ${gauss.gauss()[1][2]}`,
);
console.log("La matriz queda: " + gauss.gauss()[0]);
console.log("                 " + gauss.gauss()[1]);
