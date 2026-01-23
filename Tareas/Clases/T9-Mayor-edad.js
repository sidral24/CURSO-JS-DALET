"use strict";

//if-else
const MAYOR = 18;
let edad = 19;

class Edad {
  constructor(MAYOR, edad) {
    this._MAYOR = MAYOR;
    this._edad = edad;
  }
  get MAYOR() {
    return this._MAYOR;
  }
  set MAYOR(MAYOR) {
    this._MAYOR = MAYOR;
  }
  get edad() {
    return this._edad;
  }
  set edad(edad) {
    this._edad = edad;
  }
  ifStructure() {
    if (this._edad >= this._MAYOR) {
      return console.log(`la persona con ${this.edad} años es mayor de edad`);
    } else {
      return console.log(`la persona con ${this.edad} años es menor de edad`);
    }
  }
  switchStructure() {
    switch (true) {
      case this._edad >= 18 && this._edad <= 30:
        return console.log("Eres un chavo");

      case this._edad > 30 && this._edad <= 60:
        return console.log("Eres un chavorruco");

      case this._edad > 60 && this._edad <= 80:
        return console.log("ve a pedir la pension del bienestar");

      default:
        return console.log("Eres un niño");
    }
  }
}

let validar = new Edad(MAYOR,edad);
validar.ifStructure();
validar.switchStructure();
