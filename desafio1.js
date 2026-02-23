function validarSenha() {

    const senha1 = document.getElementById("senha1").value;
    const senha2 = document.getElementById("senha2").value;
    const msg = document.getElementById("mensagem");

    if (senha1 === senha2 && senha1.length >= 8) {
        msg.innerText = "Senha válida!";
        msg.style.color = "green";
    } else {
        msg.innerText = "Erro: Senhas diferentes ou menos de 8 caracteres.";
        msg.style.color = "red";
    }
}