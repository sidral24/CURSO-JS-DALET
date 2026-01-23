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

for (let c = 0; c < matriz[r].length; c++) {
  matrizT.push([]);
}

for (let r = 0; r < matriz.length; r++) {
  for (let c = 0; c < matriz[r].length; c++) {
    matrizT[c][r] = matriz[r][c];
  }
}
matriz;
matrizT;
console.log(
  `la matriz original es ${matriz}, su matriz transpuesta es: ${matrizT}`,
);
