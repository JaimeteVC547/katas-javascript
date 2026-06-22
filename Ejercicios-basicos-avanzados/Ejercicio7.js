// Completa esta función para que, al recibir dos números por argumento, te devuelva por consola el más alto de los dos.

function greaterNumber(numberOne , numberTwo) {
  if (numberOne > numberTwo) {
    console.log(numberOne);
  } else if (numberTwo > numberOne) {
    console.log(numberTwo);
  } else {
    console.log (`Ambos números son idénticos: ${numberOne}`);
  }
}

greaterNumber(5, 9);
greaterNumber(7, 3);
greaterNumber(6, 6);