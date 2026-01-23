//sacar el promedio de cada renglon de una matriz y guardarlo en otro vector y en otro vector sacar la serie fibonacci
"use strict";
let matriz = [[], []],
  promedio = [],
  fibonacci = [];

matriz[0][0] = 15;
matriz[0][1] = 22;
matriz[0][2] = 37;
matriz[0][3] = 41;

matriz[1][0] = 19;
matriz[1][1] = 20;
matriz[1][2] = 31;
matriz[1][3] = 44;

//promedio de los renglones

class Ejercicio {
  constructor(matriz, catidadFibonacci) {
    this._matriz = matriz;
    this._cantidadFibonacci = catidadFibonacci;
  }
  get matriz() {
    return this._matriz;
  }
  set matriz(matriz) {
    this._matriz = matriz;
  }
  get catidadFibonacci() {
    return this._cantidadFibonacci;
  }
  set catidadFibonacci(catidadFibonacci) {
    this._cantidadFibonacci = catidadFibonacci;
  }

  suma() {
    let suma = 0,
      promedio = [];
    for (let r = 0; r < matriz.length; r++) {
      for (let c = 0; c < matriz[r].length; c++) {
        suma += matriz[r][c];
      }
      promedio[r] = suma / matriz[r].length;
      suma = 0;
    }
    return promedio;
  }
  fibonacci() {
    let fibonacci = [0, 1];
    for (let i = 2; i < this._cantidadFibonacci; i++) {
      fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
    }
    return fibonacci;
  }
}

let ejer = new Ejercicio(matriz,20)
console.log(
  `el promedio del renglon 1 es: ${ejer.suma()[0]} y del renglon 2 es: ${ejer.suma()[1]}`,
);

console.log(ejer.fibonacci());
