/* ====================================
   CARD.JS - COMPONENTE DE CARD DE FILME
   Cria a estrutura HTML de um card individual de filme com interatividade
   ==================================== */

// Importa funções utilitárias necessárias
import { getYouTubeId, getRandomMatchScore, getRandomDuration, getRandomAgeBadge } from '../utils.js';

/* Cria um elemento DOM representando um card de filme */
export function createCard(item) {
    // Cria o container do card
    const card = document.createElement('div');
    card.className = 'movie-card';              // Classe base para estilização
    // Se o filme/série tem progresso de visualização, adiciona classe especial
    if (item.progress) {
        card.classList.add('has-progress');    // Mostrará barra de progresso
    }

    // Cria elemento img para a capa do filme
    const img = document.createElement('img');
    img.src = item.img;
    img.alt = `Movie cover`;

    // Cria iframe para embed do YouTube (vídeo em hover)
    const iframe = document.createElement('iframe');
    iframe.frameBorder = "0";
    iframe.allow = "autoplay; encrypted-media";  // Permite autoplay e encriptação

    // Extrai o ID do YouTube a partir da URL
    const videoId = getYouTubeId(item.youtube);

    // Adiciona iframe e img ao card
    card.appendChild(iframe);      // Vídeo (escondido inicialmente)
    card.appendChild(img);         // Imagem da capa

    // Gera classificação etária aleatória para este card
    const ageBadge = getRandomAgeBadge();

    // Cria o container com detalhes do filme (botões, informações)
    const details = document.createElement('div');
    details.className = 'card-details';  // Classe para posicionamento e estilo
    // HTML com estrutura de detalhes: botões de ação, informações e tags
    details.innerHTML = `
        <!-- Botões de ação do card -->
        <div class="details-buttons">
            <!-- Botões à esquerda: play, adicionar/concluído, like -->
            <div class="left-buttons">
                <!-- Botão play -->
                <button class="btn-icon btn-play-icon"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                <!-- Botão: checkmark se em progresso, plus se não visto -->
                ${item.progress ? '<button class="btn-icon"><i class="fas fa-check"></i></button>' : '<button class="btn-icon"><i class="fas fa-plus"></i></button>'}
                <!-- Botão like -->
                <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
            </div>
            <!-- Botão dropdown à direita -->
            <div class="right-buttons">
                <button class="btn-icon"><i class="fas fa-chevron-down"></i></button>
            </div>
        </div>
        <!-- Informações sobre o conteúdo -->
        <div class="details-info">
            <!-- Percentual de relevância aleatório -->
            <span class="match-score">${getRandomMatchScore()}% relevante</span>
            <!-- Classificação etária (A16 ou 16) -->
            <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
            <!-- Duração em horas/minutos ou número de temporadas -->
            <span class="duration">${getRandomDuration(item.progress)}</span>
            <!-- Qualidade de vídeo -->
            <span class="resolution">HD</span>
        </div>
        <!-- Tags/gêneros de classificação -->
        <div class="details-tags">
            <span>Empolgante</span>
            <span>Animação</span>
            <span>Ficção</span>
        </div>
    `;
    // Adiciona os detalhes ao card
    card.appendChild(details);


    // Se há progresso de visualização, adiciona barra visual de progresso
    if (item.progress) {
        // Cria container da barra de progresso
        const pbContainer = document.createElement('div');
        pbContainer.className = 'progress-bar-container';
        // Cria elemento que será preenchido conforme progresso
        const pbValue = document.createElement('div');
        pbValue.className = 'progress-value';
        pbValue.style.width = `${item.progress}%`;  // Define largura conforme progresso
        pbContainer.appendChild(pbValue);
        // Adiciona barra ao card
        card.appendChild(pbContainer);
    }

    // Variável para controlar delay de autoplay do vídeo
    let playTimeout;
    // Evento acionado quando mouse entra no card
    card.addEventListener('mouseenter', () => {
        // Obtém posição do card na viewport
        const rect = card.getBoundingClientRect();
        const windowWidth = window.innerWidth;
        
        // Verifica se card está perto da borda esquerda
        if (rect.left < 100) {
            card.classList.add('origin-left');   // Faz card expandir para direita
        } 
        // Verifica se card está perto da borda direita
        else if (rect.right > windowWidth - 100) {
            card.classList.add('origin-right');  // Faz card expandir para esquerda
        }

        // Aguarda 600ms antes de iniciar vídeo (reveal animation)
        playTimeout = setTimeout(() => {
            // Define src do iframe com vídeo do YouTube em autoplay
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
            // Adiciona classe para mostrar iframe
            iframe.classList.add('playing');
            // Esconde imagem da capa
            img.classList.add('playing-video');
        }, 600);
    });

    // Evento acionado quando mouse sai do card
    card.addEventListener('mouseleave', () => {
        // Cancela o timer de autoplay se mouse sair antes de 600ms
        clearTimeout(playTimeout);
        // Remove classe playing do iframe
        iframe.classList.remove('playing');
        // Mostra imagem novamente
        img.classList.remove('playing-video');
        // Limpa src do iframe para parar vídeo
        iframe.src = "";
        // Remove classes de posição de origem
        card.classList.remove('origin-left');
        card.classList.remove('origin-right');
    });

    // Retorna o card criado
    return card;
}
