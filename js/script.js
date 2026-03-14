const calcular = () => {

let km1 = Number(document.getElementById("km1").value)
let km2 = Number(document.getElementById("km2").value)

let encuentro = buscar(km1, km2)

document.getElementById("resultado").innerHTML =
"Se encuentran en el km: " + encuentro

}

const buscar = (a,b) => {

while(a < b){
a++
b--
}

return a
}