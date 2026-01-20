"use strict";
let matriz=[[],[],[],[]];
let res=0;

matriz[0][0]=1;
matriz[0][1]=2;
matriz[0][2]=3;
matriz[0][3]=4;

matriz[1][0]=1;
matriz[1][1]=2;
matriz[1][2]=3;
matriz[1][3]=4;

matriz[2][0]=1;
matriz[2][1]=2;
matriz[2][2]=3;
matriz[2][3]=4;

matriz[3][0]=1;
matriz[3][1]=2;
matriz[3][2]=3;
matriz[3][3]=4;


for (let r = 0; r < matriz.length; r++) {
    for (let c = 0; c < matriz[r].length; c++) {
        res+=matriz[r][c];
    }
}

console.log(`el resultado de la suma de los datos de la matriz es: ${res}`);
