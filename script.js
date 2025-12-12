function validarSenha() {
    const senha = document.getElementById('senha').value;

    if (senha === "0735") {
        window.location.href = "tela2.html";
    } else {
        alert("Senha incorreta!");
    }
}