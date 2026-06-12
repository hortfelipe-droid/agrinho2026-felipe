// Seleciona o botão e a seção de pilares
const botaoSaibaMais = document.getElementById('btn-saiba-mais');
const secaoPilares = document.getElementById('pilares');

// Adiciona o evento de clique ao botão
botaoSaibaMais.addEventListener('click', () => {
    // Remove a classe 'hidden' para mostrar a seção
    if (secaoPilares.classList.contains('hidden')) {
        secaoPilares.classList.remove('hidden');
        
        // Pequeno delay para o efeito de transição funcionar bem
        setTimeout(() => {
            secaoPilares.style.opacity = '1';
        }, 10);
    }
    
    // Faz a página rolar suavemente até a seção de pilares
    secaoPilares.scrollIntoView({ behavior: 'smooth' });
});