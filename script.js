function calcularRPM() {
    let vc = Number(document.getElementById("vc").value);
    let diametro = Number(document.getElementById("diametro").value);

    if (!vc || !diametro) {
        document.getElementById("resultado").innerText = "Preencha os valores!";
        return;
    }

    let rpm = (vc * 318) / diametro;

    document.getElementById("resultado").innerText =
        "RPM: " + Math.round(rpm);
}