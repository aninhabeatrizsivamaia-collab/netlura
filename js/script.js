/* ====================================
   SCRIPT.JS - LÓGICA DA PÁGINA INICIAL
   Gerencia interações de perfis, localStorage e navegação
   ==================================== */

/**
 * Inicializa os event listeners quando o DOM está pronto
 */
document.addEventListener('DOMContentLoaded', () => {
    inicializarPerfis();
    inicializarBotaoAdicionar();
    inicializarBotaoGerenciar();
});

/**
 * Inicializa os listeners para cada perfil
 * Armazena dados no localStorage e redireciona para catálogo
 */
function inicializarPerfis() {
    // Seleciona todos os perfis (excluindo o botão de adicionar)
    const perfis = document.querySelectorAll('.item-perfil:not(.item-adicionar)');
    
    perfis.forEach(perfil => {
        perfil.addEventListener('click', (e) => {
            // Previne navegação padrão para processar dados primeiro
            e.preventDefault();
            
            // Extrai informações do perfil
            const nomePerfil = perfil.querySelector('.nome-perfil').textContent;
            const imagemPerfil = perfil.querySelector('img').src;
            
            // Armazena o perfil ativo no localStorage
            salvarPerfilAtivo(nomePerfil, imagemPerfil);
            
            // Redireciona para o catálogo
            navegarParaCatalogo();
        });
    });
}

/**
 * Salva as informações do perfil ativo no localStorage
 * @param {string} nome - Nome do perfil
 * @param {string} imagem - URL da imagem do perfil
 */
function salvarPerfilAtivo(nome, imagem) {
    localStorage.setItem('perfilAtivoNome', nome);
    localStorage.setItem('perfilAtivoImagem', imagem);
    console.log(`✓ Perfil "${nome}" salvo no localStorage`);
}

/**
 * Recupera as informações do perfil ativo do localStorage
 * @returns {object} Objeto com nome e imagem do perfil, ou null
 */
function obterPerfilAtivo() {
    const nome = localStorage.getItem('perfilAtivoNome');
    const imagem = localStorage.getItem('perfilAtivoImagem');
    
    if (nome && imagem) {
        return { nome, imagem };
    }
    return null;
}

/**
 * Remove o perfil ativo do localStorage
 */
function limparPerfilAtivo() {
    localStorage.removeItem('perfilAtivoNome');
    localStorage.removeItem('perfilAtivoImagem');
    console.log('✓ Perfil ativo removido do localStorage');
}

/**
 * Redireciona o usuário para a página de catálogo
 */
function navegarParaCatalogo() {
    const caminhoProtocolo = window.location.protocol; // http: ou https:
    const caminhoHosts = window.location.host;         // localhost:8000 ou dominio.com
    const caminhoBase = window.location.pathname.includes('/aula') 
        ? '/aula%20html/' 
        : '/';
    
    window.location.href = `${caminhoProtocolo}//${caminhoHosts}${caminhoBase}catalogo/catalogo.html`;
}

/**
 * Inicializa o listener para o botão de adicionar novo perfil
 */
function inicializarBotaoAdicionar() {
    const btnAddPerfil = document.getElementById('btn-add-perfil');
    
    if (btnAddPerfil) {
        btnAddPerfil.addEventListener('click', (e) => {
            e.preventDefault();
            mostrarModalNovoPerfil();
        });
    }
}

/**
 * Mostra modal ou mensagem para criar novo perfil
 * (Pode ser expandido com um modal real no futuro)
 */
function mostrarModalNovoPerfil() {
    const nomePerfil = prompt('Digite o nome do novo perfil:');
    
    if (nomePerfil && nomePerfil.trim() !== '') {
        console.log(`✓ Novo perfil "${nomePerfil}" será criado (feature em desenvolvimento)`);
        alert(`Perfil "${nomePerfil}" será adicionado em breve!`);
        // Aqui você pode adicionar a lógica para criar um novo perfil
    }
}

/**
 * Inicializa o listener para o botão de gerenciar perfis
 */
function inicializarBotaoGerenciar() {
    const btnGerenciar = document.querySelector('.botao-gerenciar');
    
    if (btnGerenciar) {
        btnGerenciar.addEventListener('click', (e) => {
            e.preventDefault();
            gerenciarPerfis();
        });
    }
}

/**
 * Mostra opções para gerenciar perfis
 */
function gerenciarPerfis() {
    alert('Tela de gerenciamento de perfis em desenvolvimento!');
    // Aqui você pode adicionar a lógica para editar ou deletar perfis
}

/* ====================================
   FUNÇÕES AUXILIARES
   ==================================== */

/**
 * Log com timestamp para debug
 * @param {string} mensagem - Mensagem a ser exibida
 */
function logComTimestamp(mensagem) {
    const agora = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${agora}] ${mensagem}`);
}

/**
 * Verifica se há perfil ativo ao carregar a página
 */
function verificarPerfilAtivo() {
    const perfilAtivo = obterPerfilAtivo();
    
    if (perfilAtivo) {
        console.log(`✓ Perfil ativo encontrado: ${perfilAtivo.nome}`);
        return true;
    }
    
    console.log('ℹ Nenhum perfil ativo encontrado');
    return false;
}

// Executa verificação de perfil ao carregar
logComTimestamp('Script de perfis carregado com sucesso');
verificarPerfilAtivo();
