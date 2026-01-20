/*
Ejercicio1:
1. saber si una persona es mayor de edad
2. usar variables y cosntantes
3. usar template string para presentar los resultados
4. usar la condicional if-else-if
*/
"use strict";

//if-else
const MAYOR = 18;
let edad = 19;
if (edad >= MAYOR) {
  console.log(`la persona con ${edad} años es mayor de edad`);
} else {
  console.log(`la persona con ${edad} años es menor de edad`);
}

//switch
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

/*
Ejercicio2:
1.realiza un programa que de acuerdo a un numero diga que dia de la semana es,
recordando que la semana inicia en 1 y es domingo (puro if)
*/
let dia = 3;
if (dia == 1) {
  console.log(`el dia ${dia} es domingo`);
} else if (dia == 2) {
  console.log(`el dia ${dia} es lunes`);
} else if (dia == 3) {
  console.log(`el dia ${dia} es martes`);
} else if (dia == 4) {
  console.log(`el dia ${dia} es miercoles`);
} else if (dia == 5) {
  console.log(`el dia ${dia} es jueves`);
} else if (dia == 6) {
  console.log(`el dia ${dia} es viernes`);
} else if (dia == 7) {
  console.log(`el dia ${dia} es sabado`);
} else {
  console.log(`el dia ${dia} no se encuentra en el rango`);
}

//switch
switch (dia) {
  case 1:
    console.log(`el dia ${dia} es domingo`);
    break;
  case 2:
    console.log(`el dia ${dia} es lunes`);
    break;
  case 3:
    console.log(`el dia ${dia} es martes`);
    break;
  case 4:
    console.log(`el dia ${dia} es miercoles`);
    break;
  case 5:
    console.log(`el dia ${dia} es jueves`);
    break;
  case 6:
    console.log(`el dia ${dia} es viernes`);
    break;
  case 7:
    console.log(`el dia ${dia} es sabado`);
    break;
  default:
    console.log(`el dia ${dia} no se encuentra en el rango`);
    break;
}

/*
TAREA:
sumar los elementos de un vector (min 30 valores)
sacar el promedio del vector sumado
definir una matriz cuadrada y sumar todos sus elementos
desarrolla el programa de las torres de hanoi de 5 discos con 3 postes
desarrolla la solucion de problemas de una matriz de gauss-jordan de una matriz de 2x2
realiza la transpuesta de una matriz
sacar el promedio de cada renglon de una matriz y guardarlo en otro vector y en otro vector sacar la serie fibonacci
multiplicar 2 matrices
 */
