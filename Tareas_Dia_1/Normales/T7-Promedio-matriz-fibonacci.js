//sacar el promedio de cada renglon de una matriz y guardarlo en otro vector y en otro vector sacar la serie fibonacci
'use strict';
let matriz = [[], []],
  promedio = [],
  fibonacci=[];
let suma=0;
matriz[0][0] = 15;
matriz[0][1] = 22;
matriz[0][2] = 37;
matriz[0][3] = 41;

matriz[1][0] = 19;
matriz[1][1] = 20;
matriz[1][2] = 31;
matriz[1][3] = 44;

//promedio de los renglones

for (let r = 0; r < matriz.length; r++) {
    for (let c = 0; c < matriz[r].length; c++) {
        suma+=matriz[r][c]
    }
    promedio[r]=suma/matriz[r].length;
    suma=0;

}
promedio
matriz
console.log(`el promedio del renglon 1 es: ${promedio[0]} y del renglon 2 es: ${promedio[1]}`);

//fibonacci
fibonacci=[0,1]
for (let i = 2; i < 20; i++) {
    fibonacci[i]=fibonacci[i-1]+fibonacci[i-2]
}
fibonacci