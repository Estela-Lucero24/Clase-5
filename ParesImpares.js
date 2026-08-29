function paresImpares(numero) {
    if (numero > 0) {
        let indice = 1;
        while (indice <= numero) {
            indice % 2 === 0 ? console.log(" Es par: " + indice) : console.log("Es impar: " + indice)

            indice++
        }

    }
}
paresImpares(7)

console.log("TERMNA EL PRIMER PROGRAMA")

function multiplosDeTres(numero) {
  if (numero < 0) {
    console.log("Error: el número no puede ser negativo.");
    
  }

  while (numero >= 0) {
    console.log(numero % 3 === 0 ? "MÚLTIPLO" : numero);
    numero--;
  }
}
multiplosDeTres(7);