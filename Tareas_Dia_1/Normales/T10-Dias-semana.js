"use strict";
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
