// Atualiza automaticamente o ano exibido no rodapé
document.addEventListener("DOMContentLoaded", () => {
    const rodape = document.querySelector("#rodape p");
    const anoAtual = new Date().getFullYear();
    if (rodape) {
        rodape.textContent = `© ${anoAtual} – Exemplo didático de HTML da Aula`;
    }
    console.log("Página carregada com sucesso.");

    // Nova funcionalidade (v1.1.0): botão de curtidas interativo
    let curtidas = 0;
    const botaoCurtir = document.querySelector("#btn-curtir");
    const contador = document.querySelector("#contador-curtidas");

    if (botaoCurtir && contador) {
        botaoCurtir.addEventListener("click", () => {
            curtidas++;
            contador.textContent = `Curtidas: ${curtidas}`;
        });
    }
});
