function escolheIdioma () {

    let idioma = document.getElementById("idioma").value;
    let resultado;


switch (idioma) {
    case "pt":
        resultado = "Olá"
    break
    case "esp":
        resultado = "Hola"
        break
    case "fr":
        resultado = "Oui"
        break
    case "ing":
        resultado = "Hello"
        break

}

document.getElementById("resultado").innerHTML = "Saudação:" + resultado;
}
