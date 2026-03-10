const num1 = parseInt(prompt("Ingrese el primer numero"))
const num2 = parseInt(prompt("Ingrese el segundo numero"))
const num3 = parseInt(prompt("Ingrese el tercer numero"))

if(num1 > num2 && num1 > num3){
    alert(`el ${num1} es mayor`)
}
else if(num2 > num1 && num2 > num3){
    alert(`el ${num2} es mayor`)
}
else{
    alert(`el ${num3} es mayor`)
}