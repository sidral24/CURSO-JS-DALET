// "use strict";
// let persona = {
//   _nombre: "Jose Luis",
//   apellido: "Francisco",
//   edad: "36",
//   idioma: "es",
//   email: "juan123@gmail.com",
//   get nCompleto() {
//     return this._nombre + " " + this.apellido;
//   },
//   get lang() {
//     return this.idioma.toUpperCase();
//   },
//   set lang(lang) {
//     this.idioma = lang.toUpperCase();
//   },
//   cantidadDeA: function () {
//     let nombreC = this.nCompleto;
//     let cont = 0;
//     for (let i = 0; i < nombreC.length; i++) {
//       if (nombreC[i] == "a" || nombreC[i] == "A") {
//         cont++;
//       }
//     }
//     return cont;
//   },
// };

// console.log(persona);
// console.log(persona.nombre);
// console.log(persona.nCompleto);
// console.log(`cantidad de a's en el nombre completo ${persona.cantidadDeA()}`);
// persona.telefono = "3531234567";
// console.log(persona);
// delete persona.telefono;
// console.log(persona);
// persona._nombre = "cosa";
// console.log(persona._nombre);
// console.log(persona);
// console.log(persona.lang);
// persona.lang = "en";
// console.log(persona.lang);

// //otra forma de generar objetos
// let persona2 = new Object();
// persona2.nombre = "Isidro";
// persona2.apellido = "Arredondo";
// persona2.direccion = "Conocida";
// persona2.telefono = "3539639899";
// persona2.nCompleto = function () {
//   return this.nombre + " " + this.apellido;
// };

// console.log(persona2);
// console.log(persona2.nCompleto());
// console.log(persona2["telefono"]);

// //for in
// for (let propiedad in persona2) {
//   console.log(propiedad + ": " + persona2[propiedad]);
// }

// //otras formas de presentar informacion
// let personaArray = Object.values(persona);
// console.log(personaArray);

// let personaString = JSON.stringify(persona);
// console.log(personaString);

// //CONSTRUCTOR DE OBJETOS
// function Persona(nombre, apellido, email) {
//   this.nombre = nombre;
//   this.apellido = apellido;
//   this.email = email;
// }

// let padre = new Persona("Jesus", "Camarena", "123@gmail.com");
// console.log(padre);
// let madre = new Persona("Yolanda", "Camarena", "hola.gmail.com");
// console.log(madre);

// function Familia(nombre, apellido, email, parentesco) {
//   this.nombre = nombre;
//   this.apellido = apellido;
//   this.email = email;
//   this.parentesco = parentesco;
// }

// //console.log(familiar);

// let familia = [
//   new Familia("Martha", "Rodriguez", "Maro@gmail.com", "mama"),
//   new Familia("Juan", "Rodriguez", "Maro@gmail.com", "mama"),
// ];

// for (let renglon in familia) {
//   console.log(`Posicion ${renglon}`);
//   for (let valor in familia[renglon]) {
//     console.log(`${valor}: ${familia[renglon][valor]}`);
//   }
// }

// //FUNCION COSTRUCTORA
// function Computadora(procesador, memoria, tipo, marca, categoria) {
//   this.procesador = procesador;
//   this.memoria = memoria;
//   this.tipo = tipo;
//   this.marca = marca;
//   this.categoria = categoria;

//   this.Caracteristicas = () => {
//     return `${this.tipo} ${this.marca} ${this.categoria} ${this.procesador} ${this.memoria} en RAM`;
//   };
// }
// let c1 = new Computadora("Core I9", "64GB", "Laptop", "MSI", "Gamer");
// console.log(c1.Caracteristicas());

// //PROTOTYPE
// Computadora.prototype.almacenamiento = "SSD 480 GB";
// let miObjeto = new Object();
// miObjeto = c1;
// console.log(miObjeto);
// miObjeto.procesador = "Ryzen 9";
// console.log(c1);

// //METODO CALL
// let persona1 = {
//   nombre: "juan",
//   apellido: "dominguez",
//   nCompleto: function (titulo, telefono) {
//     return `${titulo} ${this.nombre} ${this.apellido} ${telefono}`;
//   },
// };

// let persona3 = {
//   nombre: "pepona",
//   apellido: "juarez",
// };

// console.log(persona1.nCompleto("ISC", "3539876543"));
// console.log(persona1.nCompleto.call(persona3, "ISC", "3539876543"));

// //METODO APPLY
// console.log(persona1.nCompleto("ISC", "3539876543"));
// let arreglo = ["ISC", "3539876543"];
// console.log(persona1.nCompleto.apply(persona3, arreglo));

// //CLASES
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
  get apellido() {}
}
let person1 = new Persona("Juan", "Hernandez");
console.log(person1);
let person2 = new Persona("Ana", "Macias");
console.log(person2);
console.log(person1.nombre);
person1.nombre = "patricio estrella";
console.log(person1.nombre);

class Familia {
  constructor(nombre, apellido, email, parentesco) {
    this._nombre = nombre;
    this._apellido = apellido;
    this._email = email;
    this._parentesco = parentesco;
  }
  get nombre(){
    return this._nombre;
  }
  get apellido(){
    return this._apellido;
  }
  get email(){
    return this._email;
  }
  get parentesco(){
    return this._parentesco;
  }
  set nombre(nombre){
    this._nombre = nombre;
  }
  set apellido(apellido){
    this._apellido = apellido;
  }
  set email(email){
    this._email = email;
  }
  set parentesco(parentesco){
    this._parentesco= parentesco;
  }
  
}

let familia = [
  new Familia("Yolanda", "Camarena", "no tiene", "Mamá"),
  new Familia("Isidro", "Arredondo", "isarma1970@gmail.com", "Papá"),
  new Familia("Isidro", "Arredondo", "isarcas2004@gmail.com", "Hijo")
];

for (let renglon in familia) {
  console.log(`Posicion ${renglon}`);
  for (let valor in familia[renglon]) {
    console.log(`${valor}: ${familia[renglon][valor]}`);
  }
}
