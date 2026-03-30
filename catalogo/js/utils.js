/* ====================================
   UTILS.JS - FUNÇÕES UTILITÁRIAS
   Contém funções auxiliares reutilizáveis em todo o projeto
   ==================================== */

/* Extrai o ID de um URL do YouTube */
export function getYouTubeId(url) {
    // Se não houver URL, retorna um vídeo padrão
    if (!url) return "7RUA0IOfar8";
    // Extrai o ID de URLs no formato youtube.com/watch?v=ID
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    // Para outros formatos, pega a última parte da URL
    return url.split('/').pop();
}

/* Gera um percentual aleatório de relevância (80-100%) */
export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80); // Entre 80 e 100
}

/* Gera duração aleatória baseado se há progresso */
export function getRandomDuration(hasProgress) {
    // Se teve progresso, é uma série (múltiplas temporadas)
    // Caso contrário, é um filme (horas e minutos)
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

/* Gera classificação etária aleatória */
export function getRandomAgeBadge() {
    // Retorna um objeto com o texto e classe CSS para estilização
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
