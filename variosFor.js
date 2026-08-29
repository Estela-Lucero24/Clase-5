//Muestra los 10 números siguientes
function mostrarNumero (numero){
    for (let indice=numero; indice <= numero+10 ; indice++ ) {
        console.log(indice);
        
    }
}
mostrarNumero(10);

//Muestra cada 3 números
function saltoNumero1 (numero){
    for (let indice=5; indice <= numero ; indice= indice+3 ) {
       console.log(indice);
        
    }
}
saltoNumero1(20)

//Sumatoria
function Sumatoria(numero){
    let indice=1
    let suma=0
    while (indice<=numero) {
        suma=suma+indice
        indice++
        
    }
    return (suma);

}
console.log(Sumatoria(100))

function factorial (numero){
    let resultado=1
    let contador=1
    if (numero> 0 && Number.isInteger(numero)) { 
        while (contador <= numero){
            resultado= resultado*contador
            contador++
        }
}
return (resultado);

} 
console.log(factorial(5));

//Fibonaccibreak
function fibonacciHasta(numero) {
    let a = 0;
    let b = 1;

    console.log(a);
    console.log(b);

    for (let i = 2; ; i++) {
        let siguiente = a + b;

        if (siguiente > numero) break;

        console.log(siguiente);

        a = b;
        b = siguiente;
    }
}

fibonacciHasta(5);

//Fibonacci2
function fibonacciHasta(numero) {
    let a = 0;
    let b = 1;

    console.log(a);
    console.log(b);

    for (let siguiente = a + b; siguiente <= numero; siguiente = a + b) {
        console.log(siguiente);

        a = b;
        b = siguiente;
    }
}
fibonacciHasta(7);

//FibonacciProfe
function serieFibonacci(m) {
  let a = 0,
    b = 1;
  for (let j = 0; j <= m; j++) {
    console.log(`${j}: ${a}`);
    let siguiente = a + b;
    a = b;
    b = siguiente;
  }
}
serieFibonacci(5);


