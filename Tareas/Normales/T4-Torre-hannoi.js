"use strict";
function hannoi(discos, inicio, auxiliar, destino) {
  if (discos == 1) {
    console.log(`moviendo disco de la torre ${inicio} a la torre ${destino}`);
  } else {
    hannoi(discos - 1, inicio, destino, auxiliar);
    console.log(`moviendo disco de la torre ${inicio} a la torre ${destino}`);
    hannoi(discos - 1, auxiliar, inicio, destino);
  }
}
let discos = 5;
console.log(`cantidad de movimientos: ${2 ** discos - 1}`);

hannoi(discos, 1, 2, 3);
