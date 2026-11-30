const botoes = documento.querySelectorAll("button");

botoes.forEach(function (botao){
    let curtiu = false;
    botao.addEventListener("click", botaoClicado);
    function botaoClicado(){
        let texto = botao.querySelector("span");
        if (curtiu === false){
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    }
});

const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

btnTemaEscuro.addEventListener("click", function (){
    document.body.classList.toggle("tema-escuro");
});