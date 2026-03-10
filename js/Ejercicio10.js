const numero = prompt("Ingrese tu numero favorito")
const pantalla = document.getElementById("pantalla")

if(numero%2 === 0){
    pantalla.innerHTML = `El numero ${numero} es divisible por 2`
}
else if(numero%3 === 0){
    pantalla.innerHTML = `El numero ${numero} es divisible por 3`
}
else if(numero%5 === 0){
    pantalla.innerHTML = `El numero ${numero} es divisible por 5`
}
else if(numero%7 === 0){
    pantalla.innerHTML = `El numero ${numero} es divisible por 7`
}
else{
    pantalla.innerHTML = `El numero ${numero} no es divisible por 2, 3, 5 o 7`
}