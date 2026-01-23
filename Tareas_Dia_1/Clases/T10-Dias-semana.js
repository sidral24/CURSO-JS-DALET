"use strict";
let dia = 3;
class Semana {
  constructor(dia) {
    this._dia = dia;
  }
  get dia() {
    return this._dia;
  }
  set dia(dia) {
    this._dia = dia;
  }
  ifStructure() {
    if (this._dia == 1) {
      return console.log(`el dia ${this._dia} es domingo`);
    } else if (this._dia == 2) {
      return console.log(`el dia ${this._dia} es lunes`);
    } else if (this._dia == 3) {
      return console.log(`el dia ${this._dia} es martes`);
    } else if (this._dia == 4) {
      return console.log(`el dia ${this._dia} es miercoles`);
    } else if (this._dia == 5) {
      return console.log(`el dia ${this._dia} es jueves`);
    } else if (this._dia == 6) {
      return console.log(`el dia ${this._dia} es viernes`);
    } else if (this._dia == 7) {
      return console.log(`el dia ${this._dia} es sabado`);
    } else {
      return console.log(`el dia ${this._dia} no se encuentra en el rango`);
    }
  }
  switchStructure() {
    switch (this._dia) {
      case 1:
        return console.log(`el dia ${this._dia} es domingo`);
      case 2:
        return console.log(`el dia ${this._dia} es lunes`);
      case 3:
        return console.log(`el dia ${this._dia} es martes`);
      case 4:
        return console.log(`el dia ${this._dia} es miercoles`);
      case 5:
        return console.log(`el dia ${this._dia} es jueves`);
      case 6:
        return console.log(`el dia ${this._dia} es viernes`);
      case 7:
        return console.log(`el dia ${this._dia} es sabado`);
      default:
        return console.log(`el dia ${this._dia} no se encuentra en el rango`);
    }
  }
}

let semana = new Semana(dia);
semana.ifStructure();
semana.switchStructure();
