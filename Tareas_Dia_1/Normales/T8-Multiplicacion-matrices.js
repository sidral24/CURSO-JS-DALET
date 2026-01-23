//multiplicar 2 matrices
"use strict";
let matriz = [[], []],
  matriz2 = [[], [], [], []],
  matrizRes = [[], []];
let suma = 0;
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

let c = matriz[0].length,
  r2 = matriz2.length;

if (c == r2) {
  for (let r = 0; r < matriz.length; r++) {
    for (let c = 0; c < matriz2[r].length; c++) {
      for (let r2 = 0; r2 < matriz2.length; r2++) {
        suma += matriz[r][r2] * matriz2[r2][c];
        matrizRes[r][c] = suma;
      }
      suma = 0;
    }
    console.log(suma);
  }
  matrizRes;
}
else{
    console.log('Las matrices no se pueden multiplicar');
}
