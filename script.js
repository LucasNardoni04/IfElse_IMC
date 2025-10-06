let peso = prompt("Insira o seu peso: ")
let altura = prompt("Insira a sua altura: ")
let imc = peso / (altura * altura)

if (imc < 18.5){
    document.getElementById("situacao").innerHTML = "Abaixo do Peso!";
}
if (imc >= 18.5 && imc <=24.9){
    document.getElementById("situacao").innerHTML = "Peso normal!";
}
if (imc >= 25 && imc <=29.9){
    document.getElementById("situacao").innerHTML = "Sobrepeso!";
}
if (imc >= 30 && imc <=34.9){
    document.getElementById("situacao").innerHTML = "Obesidade grau |!";
}
if (imc >= 35 && imc <=39.9){
    document.getElementById("situacao").innerHTML = "Obesidade grau ||!";
}
if (imc > 40){
    document.getElementById("situacao").innerHTML = "Obesidade grau |||!";
}