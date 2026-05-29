const botao = document.querySelector("button");

botao.addEventListener("click", () => {

    botao.innerHTML = "Entrando... ❤️";

    setTimeout(() => {

        alert("Bem-vinda ao nosso site ❤️");

        botao.innerHTML = "Entrar";

    }, 1500);

});