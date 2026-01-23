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
