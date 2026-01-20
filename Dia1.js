"use strict"; //pa que no halla pedos con otros lenguajes
//OPERADORES

//aritmeticos
/*
    suma +
    resta -
    división / 
    multiplicación *
    modulo %
    potencia **
    decremento --
    incremento ++
*/

let numero = 5,
  res;
res = numero ** 2;
console.log(res);

--numero;
console.log(numero);

//asignación
/*
    =
    *=
    /=
    +=
    -=
    **=
*/

let num = 5,
  res1;
res1 = num;
res1 += num;
console.log(res1);

//comparación
/*
    ==
    !=
    >
    <
    <=
    >=
    ===
    !==
*/
let a = 5,
  b = "5";

console.log(a);
console.log(b);

console.log("a==b", a == b);
console.log("a===b", a === b);

console.log(`${a}!=${b} -> ${a != b}`);

//logicos
/*
    && and
    || or
    ! not
*/

let dato = -1,
  max = 15,
  min = 0;
let verificar;
verificar = dato >= min && dato <= max;

//console.log(`el numero ${dato}, se encuentra en el rango? ${verificar}`);

//sentencias de decision
//if-else
if (dato > min && dato <= max) {
  console.log(`el numero ${dato}, se encuentra en el rango`);
} else if (dato > max) {
  console.log(`el numero ${dato}, es mayor al maximo`);
} else if (dato < min) {
  console.log(`el numero ${dato}, es menor al minimo del rango`);
} else {
  console.log(`el numero ${dato}, es 0`);
}

//operador ternario
// (condicion) ? true : false
dato >= 0
  ? console.log(`el dato ${dato}es positivo`)
  : console.log(`el dato ${dato} es negativo`);

//switch
let edad = 21;

switch (true) {
  case edad >= 18 && edad <= 30:
    console.log("Eres un chavo");
    break;
  case edad > 30 && edad <= 60:
    console.log("Eres un chavorruco");
    break;
  case edad > 60 && edad <= 80:
    console.log("ve a pedir la pension del bienestar");
    break;
  default:
    console.log("Eres un niño");
    break;
}

//CICLOS
//while (sirve para iterar codigo)
let cont = 1;
while (cont <= 10) {
  if (cont % 2 == 0) {
    console.log(`el numero ${cont} es par`);
  }
  cont++;
}

//do-while (repite codigo por lo menos una vez)
cont = 1;
do {
  if (cont % 2 == 0) {
    console.log(`el numero ${cont} es par`);
  }
  cont++;
} while (cont <= 10);

//for
for (let i = 2; i <= 10; i += 2) {
  console.log(`el numero ${i} es par`);
}

//ARREGLOS
let numeros = ["juan", 10, "jose", null, NaN];
numeros[0] = 25;
numeros[10] = 50;
numeros[5] = "dalet";
for (let i = 0; i < numeros.length; i++) {
  console.log(`la posicion ${i} tiene el valor de ${numeros[i]}`);
}
console.log(typeof numeros);

//MATRICES
let matriz = [[], [], []];
matriz[0][0] = "Erick";
matriz[0][1] = "Lily";
matriz[0][2] = "Joselito";

matriz[1][0] = 99;
matriz[1][1] = 45;
matriz[1][2] = 15;

matriz[2][0] = true;
matriz[2][1] = false;
matriz[2][2] = true;

let r = matriz.length - 1;
for (let c = 0; c < matriz[r].length; c++) {
  if (matriz[2][c]) console.log(`${matriz[0][c]}`);
}
