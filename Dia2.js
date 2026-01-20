//funciones incorporadas para trabajo de cadenas en js
/*
length
Refleja la length de la cadena. Solo lectura.

charAt(index)
Devuelve el caracter (exactamente una unidad de código UTF-16) en el index especificado.

charCodeAt(index)
Devuelve un número que es el valor de la unidad de código UTF-16 en el index dado.

codePointAt(pos)
Devuelve un número entero no negativo que es el valor del punto de código del punto de código codificado en UTF-16 que comienza en la pos especificada.

concat(str[, ...strN])
Combina el texto de dos (o más) cadenas y devuelve una nueva cadena.

includes(searchString [, position])
Determina si la cadena de la llamada contiene searchString.

endsWith(searchString[, length])
Determina si una cadena termina con los caracteres de la cadena searchString.

indexOf(searchValue[, fromIndex])
Devuelve el índice dentro del objeto String llamador de la primera aparición de searchValue, o -1 si no lo encontró.

lastIndexOf(searchValue[, fromIndex])
Devuelve el índice dentro del objeto String llamador de la última aparición de searchValue, o -1 si no lo encontró.

localeCompare(compareString[, locales[, options]])
Devuelve un número que indica si la cadena de referencia compareString viene antes, después o es equivalente a la cadena dada en el orden de clasificación.

match(regexp)
Se utiliza para hacer coincidir la expresión regular regexp con una cadena.

matchAll(regexp)
Devuelve un iterador de todas las coincidencias de regexp.

normalize([form])
Devuelve la forma de normalización Unicode del valor de la cadena llamada.

padEnd(targetLength[, padString])
Rellena la cadena actual desde el final con una cadena dada y devuelve una nueva cadena de longitud targetLength.

padStart(targetLength[, padString])
Rellena la cadena actual desde el principio con una determinada cadena y devuelve una nueva cadena de longitud targetLength.

repeat(count)
Devuelve una cadena que consta de los elementos del objeto repetidos count veces.

replace(searchFor, replaceWith)
Se usa para reemplazar ocurrencias de searchFor usando replaceWith. searchFor puede ser una cadena o expresión regular, y replaceWith puede ser una cadena o función.

replaceAll(searchFor, replaceWith)
Se utiliza para reemplazar todas las apariciones de searchFor usando replaceWith. searchFor puede ser una cadena o expresión regular, y replaceWith puede ser una cadena o función.

search(regexp)
Busca una coincidencia entre una expresión regular regexp y la cadena llamadora.

slice(beginIndex[, endIndex])
Extrae una sección de una cadena y devuelve una nueva cadena.

split([sep[, limit] ])
Devuelve un arreglo de cadenas pobladas al dividir la cadena llamadora en las ocurrencias de la subcadena sep.

startsWith(searchString[, length])
Determina si la cadena llamadora comienza con los caracteres de la cadena searchString.

substr()
Devuelve los caracteres en una cadena que comienza en la ubicación especificada hasta el número especificado de caracteres.

substring(indexStart[, indexEnd])
Devuelve una nueva cadena que contiene caracteres de la cadena llamadora de (o entre) el índice (o indeces) especificados.

toLocaleLowerCase( [locale, ...locales])
Los caracteres dentro de una cadena se convierten a minúsculas respetando la configuración regional actual.Para la mayoría de los idiomas, devolverá lo mismo que toLowerCase().

toLocaleUpperCase( [locale, ...locales])
Los caracteres dentro de una cadena se convierten a mayúsculas respetando la configuración regional actual.Para la mayoría de los idiomas, devolverá lo mismo que toUpperCase().

toLowerCase()
Devuelve el valor de la cadena llamadora convertido a minúsculas.

toString()
Devuelve una cadena que representa el objeto especificado. Redefine el método Object.prototype.toString().

toUpperCase()
Devuelve el valor de la cadena llamadora convertido a mayúsculas.

trim()
Recorta los espacios en blanco desde el principio y el final de la cadena. Parte del estándar ECMAScript 5.

trimStart()
Recorta los espacios en blanco desde el principio de la cadena.

trimEnd()
Recorta los espacios en blanco del final de la cadena.

valueOf()
Devuelve el valor primitivo del objeto especificado. Redefine el método Object.prototype.valueOf().

*/

//funciones incorporadas de la clase math
/*
Propiedades:
    Math.E
    Constante de Euler, la base de los logaritmos naturales, aproximadamente 2.718.

    Math.LN2
    Logaritmo natural de 2, aproximadamente 0.693.

    Math.LN10
    Logaritmo natural de 10, aproximadamente 2.303.

    Math.LOG2E
    Logaritmo de E con base 2, aproximadamente 1.443.

    Math.LOG10E
    Logaritmo de E con base 10, aproximadamente 0.434.

    Math.PI
    Ratio de la circunferencia de un circulo respecto a su diámetro, aproximadamente 3.14159.

    Math.SQRT1_2
    Raíz cuadrada de 1/2; Equivalentemente, 1 sobre la raíz cuadrada de 2, aproximadamente 0.707.

    Math.SQRT2
    Raíz cuadrada de 2, aproximadamente 1.414.

Metodos
    Math.abs(x)
    Devuelve el valor absoluto de un número.

    Math.acos(x)
    Devuelve el arco coseno de un número.

    Math.acosh(x)
    Devuelve el arco coseno hiperbólico de un número.

    Math.asin(x)
    Devuelve el arco seno de un número.

    Math.asinh(x)
    Devuelve el arco seno hiperbólico de un número.

    Math.atan(x)
    Devuelve el arco tangente de un número.

    Math.atanh(x)
    Devuelve el arco tangente hiperbólico de un número.

    Math.atan2(y, x)
    Devuelve el arco tangente del cuociente de sus argumentos.

    Math.cbrt(x)
    Devuelve la raíz cúbica de un número.

    Math.ceil(x)
    Devuelve el entero más pequeño mayor o igual que un número.

    Math.clz32(x)
    Devuelve el número de ceros iniciales de un entero de 32 bits.

    Math.cos(x)
    Devuelve el coseno de un número.

    Math.cosh(x)
    Devuelve el coseno hiperbólico de un número.

    Math.exp(x)
    Devuelve Ex, donde x es el argumento, y E es la constante de Euler (2.718...), la base de los logaritmos naturales.

    Math.expm1(x)
    Devuelve ex - 1.

    Math.floor(x)
    Devuelve el mayor entero menor que o igual a un número.

    Math.fround(x)
    Devuelve la representación flotante de precisión simple más cercana de un número.

    Math.hypot([x[, y[, …]]])
    Devuelve la raíz cuadrada de la suma de los cuadrados de sus argumentos.

    Math.imul(x, y)
    Devuelve el resultado de una multiplicación de enteros de 32 bits.

    Math.log(x)
    Devuelve el logaritmo natural (log, también ln) de un número.

    Math.log1p(x)
    Devuelve el logaritmo natural de x + 1 (loge, también ln) de un número.

    Math.log10(x)
    Devuelve el logaritmo en base 10 de x.

    Math.log2(x)
    Devuelve el logaritmo en base 2 de x.

    Math.max([x[, y[, …]]])
    Devuelve el mayor de cero o más números.

    Math.min([x[, y[, …]]])
    Devuelve el más pequeño de cero o más números.

    Math.pow(x, y)
    Las devoluciones de base a la potencia de exponente, que es, baseexponent.

    Math.random()
    Devuelve un número pseudo-aleatorio entre 0 y 1.

    Math.round(x)
    Devuelve el valor de un número redondeado al número entero más cercano.

    Math.sign(x)
    Devuelve el signo de la x, que indica si x es positivo, negativo o cero.

    Math.sin(x)
    Devuelve el seno de un número.

    Math.sinh(x)
    Devuelve el seno hiperbólico de un número.

    Math.sqrt(x)
    Devuelve la raíz cuadrada positiva de un número.

    Math.tan(x)
    Devuelve la tangente de un número.

    Math.tanh(x)
    Devuelve la tangente hiperbólica de un número.

    Math.toSource() No estándar
    Devuelve la cadena "Math".

    Math.trunc(x)
    Devuelve la parte entera del número x, la eliminación de los dígitos fraccionarios.
*/

//FUNCIONES
//"use strict";
function imp(dato) {
  console.log(dato);
  return toString(dato).length;
}
let msj = "hola desde la funcion";
let t;
t = imp(msj);
console.log(t);

function modulo(dividendo, divisor) {
  return dividendo % divisor;
}
let dividendo = 25,
  divisor = 78;
console.log(modulo(dividendo, divisor));

//paso de parametros por valor: solo con tipo de dato primitivo(no se puede modificar)
//paso de parametros por referencia: tipo de dato abstracto (arreglos/objetos) se puede modificar

function cLetra(str) {
  for (let i = 0; i < str.length; i++) {
    console.log(str[i]);
    if (str[i] == "o") {
      str = "H0la";
    }
  }
  str[1] = 0;
  console.log(str);
}
cLetra("Hola");

//FUNCIONES RECURSIVAS
/*function myFuncion(parametro){
    Bloque de codigo
    myFuncion(argumento)
}
*/
function fRecursiva(n) {
  //   if (n == 1) {
  //     console.log(n);
  //   } else {
  //     console.log(n);
  //     fRecursiva(n - 1);
  //   }
  console.log(n);
  n == 1 ? console.log(n) : fRecursiva(n - 1);
  console.log(n);
}

fRecursiva(5);

//ejercicio:
/*
realiza un programa recursivo para alimentar a un vector de 20 elementos con especies de pajaros;
a la vez en la misma funcion llenar otro vector con los alimentos donde correspondan los indices de 
alimentos a cada especie de pajaro, realiza la funcion para recorrer y mostrar los vectores.
*/

let pajaros = [];
let semillas = [];

function alimentacion(cantidad) {
  if (cantidad == 0) {
    pajaros[cantidad] = "pajaro " + cantidad;
    semillas[cantidad] = "semilla " + cantidad;
    console.log(`el ${pajaros[cantidad]} come de la ${semillas[cantidad]}`);
  } else {
    pajaros[cantidad] = "pajaro " + cantidad;
    semillas[cantidad] = "semilla " + cantidad;
    alimentacion(cantidad - 1);
    console.log(`el ${pajaros[cantidad]} come de la ${semillas[cantidad]}`);
  }
}
alimentacion(20);

//ejercicio 2
/*
realiza un programa recursivo para calcular el numero de control de todos los compañeros de tu clase 
donde se almacenen los datos en una matriz y el no de control generado en un vector
0:nombre 1:tecnologico 2:id_est 3:año
*/
let datos = [
  ["David Melgoza Martinez", "420", "9", "2022"],
  ["Jesús Eduardo Cárdenas Ávila", "420", "431", "2022"],
  ["Luis Gabriel López Vega", "420", "427", "2022"],
  ["Isidro Arredondo Camarena", "420", "417", "2022"],
  ["Edgar Cortés Resendiz", "420", "439", "2022"],
  ["Jesús Emiliano Navarrete Moreno", "420", "444", "2022"],
  ["Jesús Daniel Méndez Moreno", "420", "387", "2022"],
  ["Jorge Hernández", "420", "447", "2022"],
  ["Leonardo León Moreno", "420", "390", "2022"],
  ["José Alberto Avalos Álvarez", "420", "420", "2022"],
  ["Jesús Sánchez Cornejo", "420", "433", "2022"],
  ["Ludwig Ivan Ortiz Sierra", "420", "436", "2022"],
  ["Mora Nuñez Santiago Antonio", "420", "391", "2022"],
  ["Alondra Alejandra López Medellin", "420", "450", "2022"],
  ["Daniel Gómez Villaseñor", "420", "392", "2022"],
  ["Claudia Maritza Santibañez Garcia", "420", "53", "2022"],
  ["Miguel Angel Romero Barajas", "420", "413", "2022"],
  ["Vanessa Tamayo Núñez", "420", "445", "2022"],
  ["Omar Vega López", "420", "516", "2022"],
  ["Daniel Esquivel Ayala", "420", "451", "2022"],
];

function noControl(lista) {
  let vec = [];
  if (datos[lista][2].length == 1) {
    datos[lista][2] = "00" + datos[lista][2];
  } else if (datos[lista][2].length == 2) {
    datos[lista][2] = "0" + datos[lista][2];
  }
  if (lista == 0) {
    vec[lista] = datos[lista][3]
      .substring(2)
      .concat(datos[lista][1])
      .concat(datos[lista][2]);
    console.log(`el numero de control de ${datos[lista][0]} es ${vec[lista]}`);
  } else {
    vec[lista] = datos[lista][3]
      .substring(2)
      .concat(datos[lista][1])
      .concat(datos[lista][2]);
    noControl(lista - 1);
    console.log(`el numero de control de ${datos[lista][0]} es ${vec[lista]}`);
  }
}
noControl(19);
