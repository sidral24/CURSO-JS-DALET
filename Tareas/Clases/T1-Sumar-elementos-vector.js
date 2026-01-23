"use strict";
//T1. Sumar los elementos de un vector (min 30 valores)
let vec = [
  1, 2, 3, 4, 5, 6, 6, 7, 8, 8, 6, 5, 3, 2, 3, 4, 4, 4, 4, 4, 2, 2, 2, 3, 3, 34,
  3, 45, 7, 3, 2,
];
//let res = 0;
class Suma {
  constructor(vector) {
    this._vector = vector;
  }
  get vector() {
    return this._vector;
  }
  set vector(vector) {
    this._vector = vector;
  }
  suma() {
    let res = 0;
    for (let i = 0; i < this._vector.length; i++) {
      res += this._vector[i];
    }
    return res;
  }
}
let suma = new Suma(vec);
console.log(suma.suma());
