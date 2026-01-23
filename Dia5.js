class Persona {
  constructor(nombre, apellido) {
    this._nombre = nombre;
    this._apellido = apellido;
  }
  get nombre() {
    return this._nombre;
  }
  set nombre(nombre) {
    this._nombre = nombre;
  }
  get apellido() {
    return this._apellido;
  }
  set apellido(apellido) {
    this._apellido = apellido;
  }
  nCompleto() {
    return `El nombre de la persona es: ${this._nombre} ${this._apellido}`;
  }
  toString(){
    return this.nCompleto();
  }
}

class Empleado extends Persona {
  constructor(nombre, apellido, tarjeta, departamento) {
    super(nombre, apellido);
    this._tarjeta = tarjeta;
    this._departamento = departamento;
  }
  get tarjeta() {
    return this._tarjeta;
  }
  set tarjeta(tarjeta) {
    this._tarjeta = tarjeta;
  }
  get departamento() {
    return this._departamento;
  }
  set departamento(departamento) {
    this._departamento = departamento;
  }
  nCompleto() {
    return `${super.nCompleto()} --> 
    Datos laborales: Tarjeta:${this._tarjeta} Departamento:${this._departamento}`;
  }
}
let persona1 = new Persona("Juan", "perez");
console.log(persona1.nCompleto());

//herencia
let empleado1 = new Empleado(
  "Erick",
  "Villanueva",
  544,
  "SIstemas y Computacion",
);
console.log(empleado1.nCompleto());
console.log(persona1.toString());
console.log(empleado1.toString());

