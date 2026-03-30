/* ====================================
   MAIN.JS - SCRIPT PRINCIPAL DO CATÁLOGO
   Orquestra o carregamento dos dados, atualização de perfil e renderização dos carrosséis
   ==================================== */

// Importa dados de categorias e filmes
import { categories, profilesCatalogs } from './data.js';
// Importa função para criar componentes de carrossel
import { createCarousel } from './components/Carousel.js';

// Executa quando o HTML foi completamente carregado
document.addEventListener('DOMContentLoaded', () => {
    // Recupera informações do perfil ativo do localStorage
    // (definido quando o usuário clica em um perfil na página inicial)
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se houver informações do perfil, atualiza a navbar
    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        // Atualiza o nome na navbar
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // Atualiza a imagem do perfil na navbar
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Seleciona o container onde os carrosséis serão injetados
    const container = document.getElementById('main-content');
    
    // Se o container existir, cria um carrossel para cada categoria
    if (container) {
        // Obtém o catálogo do perfil ativo, ou usa o catálogo padrão se não encontrar
        const catalogoAtivo = nomePerfil && profilesCatalogs[nomePerfil] 
            ? profilesCatalogs[nomePerfil] 
            : categories;
        
        catalogoAtivo.forEach(category => {
            // createCarousel cria a estrutura HTML do carrossel com todos os filmes
            const carousel = createCarousel(category);
            // Adiciona o carrossel ao container
            container.appendChild(carousel);
        });
    }
});
