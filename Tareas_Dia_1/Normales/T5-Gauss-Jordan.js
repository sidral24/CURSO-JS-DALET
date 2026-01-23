"use strict";
let matriz = [
  [2, 6, 9],
  [5, 8, 9],
];
let divisor, restador;

if (matriz[0][0] != 1) {
  divisor = matriz[0][0];
  matriz[0][0] /= divisor;
  matriz[0][1] /= divisor;
  matriz[0][2] /= divisor;
}

restador = matriz[1][0];
matriz[1][0] -= restador * matriz[0][0];
matriz[1][1] -= restador * matriz[0][1];
matriz[1][2] -= restador * matriz[0][2];

if (matriz[1][1] != 1) {
  divisor = matriz[1][1];
  matriz[1][0] /= divisor;
  matriz[1][1] /= divisor;
  matriz[1][2] /= divisor;
}

restador = matriz[0][1];
matriz[0][0] -= restador * matriz[1][0];
matriz[0][1] -= restador * matriz[1][1];
matriz[0][2] -= restador * matriz[1][2];

matriz;
