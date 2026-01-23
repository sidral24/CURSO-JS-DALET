"use strict";

let vec = [
  1, 2, 3, 4, 5, 6, 6, 7, 8, 8, 6, 5, 3, 2, 3, 4, 4, 4, 4, 4, 2, 2, 2, 3, 3, 34,
  3, 45, 7, 3, 2,
];
let res=0;

for (let i = 0; i < vec.length; i++) {
    res+= vec[i];
}
console.log(`el resultado de la suma del vector es ${res}`);
res/=vec.length
console.log(`el promedio de los datos ingresados en el vector es ${res}`);

