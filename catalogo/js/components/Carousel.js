/* ====================================
   CAROUSEL.JS - COMPONENTE DE CARROSSEL
   Cria a estrutura de um carrossel (slider) contendo múltiplos cards de filmes
   ==================================== */

// Importa função para criar cards individuais
import { createCard } from './Card.js';

/* Cria um carrossel/slider para uma categoria de filmes */
export function createCarousel(category) {
    // Cria a seção/container do carrossel
    const section = document.createElement('div');
    section.className = 'slider-section';       // Classe para estilização

    // Cria header contendo título e indicadores
    const header = document.createElement('div');
    header.className = 'slider-header';         // Header da seção

    // Cria e configura o título da categoria
    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;           // Ex: "Para você", "Séries", etc

    // Cria container para indicadores (bolinhas de navegação)
    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    // Adiciona título e indicadores ao header
    header.appendChild(title);
    header.appendChild(indicators);
    // Adiciona header à seção
    section.appendChild(header);

    // Cria o container da linha de filmes (onde os cards serão adicionados)
    const row = document.createElement('div');
    row.className = 'movie-row';                 // Classe para layout horizontal

    // Itera sobre cada filme na categoria e cria um card
    category.items.forEach(item => {
        // Cria card individual para o filme
        const card = createCard(item);
        // Adiciona card à linha
        row.appendChild(card);
    });

    // Adiciona a linha de filmes à seção
    section.appendChild(row);
    // Retorna a seção completa
    return section;
}
