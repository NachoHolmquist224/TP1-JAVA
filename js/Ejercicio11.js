const numero = prompt("Ingrese tu numero favorito");
const pantalla = document.getElementById("pantalla");
pantalla.innerHTML = `El numero ingresado "${numero}" es divisible por: `;

if (!isNaN(numero)) {
  if (numero % 2 === 0) {
    pantalla.innerHTML += "2 ";
  }

  if (numero % 3 === 0) {
    pantalla.innerHTML += "3 ";
  }

  if (numero % 5 === 0) {
    pantalla.innerHTML += "5 ";
  }

  if (numero % 7 === 0) {
    pantalla.innerHTML += "7 ";
  }
}
else{
    pantalla.innerHTML = "No ingresaste un numero"
}
