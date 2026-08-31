// Atualiza automaticamente o ano exibido no rodapé
document.addEventListener("DOMContentLoaded", () => {
    const rodape = document.querySelector("#rodape p");
    const anoAtual = new Date().getFullYear();
    if (rodape) {
        rodape.textContent = `© ${anoAtual} – Exemplo didático de HTML da Aula`;
    }
    console.log("Página carregada com sucesso.");
});
