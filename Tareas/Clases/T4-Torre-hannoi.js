"use strict";
class Hannoi {
  constructor(discos, inicio, auxiliar, destino) {
    this._discos = discos;
    this._inicio = inicio;
    this._auxiliar = auxiliar;
    this._destino = destino;
  }
  hannoi(discos, inicio, auxiliar, destino) {
    if (discos == 1) {
      console.log(`moviendo disco de la torre ${inicio} a la torre ${destino}`);
    } else {
      this.hannoi(discos - 1, inicio, destino, auxiliar);
      console.log(`moviendo disco de la torre ${inicio} a la torre ${destino}`);
      this.hannoi(discos - 1, auxiliar, inicio, destino);
    }
  }
}
let discos = 5;
let hannoi=new Hannoi(discos,1,2,3);

hannoi.hannoi(discos,1,2,3);

console.log(`cantidad de movimientos: ${2 ** discos - 1}`);

//hannoi(discos, 1, 2, 3);

