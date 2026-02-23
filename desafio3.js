function validarEntrada() {

    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const msg = document.getElementById("mensagem");

    if (nome === "" || idade < 0) {
        msg.innerText = "Erro: Nome vazio ou idade negativa!";
        msg.style.color = "red";
    } else {
        msg.innerText = "Acesso permitido!";
        msg.style.color = "green";
    }
}