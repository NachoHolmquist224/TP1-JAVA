const num1 = parseInt(prompt("Ingrese el primer numero"))
const num2 = parseInt(prompt("Ingrese el segundo numero"))

if(num1 > num2){
    alert(`el ${num1} es mayor`)
}
else if(num1 === num2){
    alert(`son iguales`)
}
else{
    alert(`el ${num2} es mayor`)
}