/**
 * ==========================================================================
 * VALSA HENLUI — Escola de Música & Arte
 * Arquivo: js/main.js
 * Descrição: Scripts de interatividade da landing page
 *
 * Funcionalidades:
 *   1. Atualização automática do ano no rodapé
 *   2. Geração dinâmica das notas musicais animadas no hero
 *   3. Scroll reveal — animação de entrada dos elementos ao rolar a página
 *   4. Navbar — sombra dinâmica ao rolar a página
 * ==========================================================================
 */

'use strict'; /* Ativa o modo estrito do JavaScript para evitar erros silenciosos */


/* ==========================================================================
   1. ANO DINÂMICO NO RODAPÉ
   Atualiza automaticamente o ano de copyright sem precisar editar o HTML
   ========================================================================== */

/**
 * Busca o elemento #footer-year no rodapé e insere o ano atual.
 * Assim, o copyright se atualiza automaticamente todo ano.
 */
(function atualizarAnoRodape() {
  const elementoAno = document.getElementById('footer-year');

  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }
})();


/* ==========================================================================
   2. NOTAS MUSICAIS ANIMADAS NO HERO
   Cria spans com símbolos musicais e posiciona-os aleatoriamente.
   A animação CSS (floatNote) cuida do movimento de subida.
   ========================================================================== */

/**
 * Configurações das notas musicais.
 * Altere aqui para ajustar a quantidade, tamanho ou símbolos.
 */
const NOTAS_CONFIG = {
  quantidade:    20,        /* Número de notas geradas simultaneamente       */
  simbolos:      ['♩', '♪', '♫', '♬', '🎵', '🎶'],
  tamanhoMin:    28,        /* Tamanho mínimo da fonte em px                 */
  tamanhoMax:    36,        /* Variação adicional de tamanho (px)            */
  duracaoMin:    12,        /* Duração mínima da animação em segundos        */
  duracaoVariac: 22,        /* Variação adicional de duração (segundos)      */
  delayMax:      18,        /* Delay máximo de início da animação (segundos) */
};

/**
 * Gera um número aleatório entre min e (min + variacao).
 * @param {number} min      — Valor mínimo
 * @param {number} variacao — Intervalo adicional
 * @returns {number}
 */
function aleatorio(min, variacao) {
  return min + Math.random() * variacao;
}

/**
 * Inicializa as notas musicais flutuantes no container do hero.
 * Cada nota é um <span> com posição, tamanho e temporização aleatórios.
 */
function inicializarNotasMusicais() {
  const container = document.getElementById('heroNotes');

  /* Sai silenciosamente se o container não existir na página */
  if (!container) return;

  /* Cria um DocumentFragment para inserir todos os spans de uma vez
     (mais eficiente do que append individual no DOM) */
  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < NOTAS_CONFIG.quantidade; i++) {
    const nota = document.createElement('span');

    /* Escolhe um símbolo musical aleatório do array */
    nota.textContent = NOTAS_CONFIG.simbolos[
      Math.floor(Math.random() * NOTAS_CONFIG.simbolos.length)
    ];

    /* Define posição horizontal, tamanho e temporização aleatórios via CSS inline */
    nota.style.cssText = [
      `left:              ${Math.random() * 100}%`,
      `font-size:         ${aleatorio(NOTAS_CONFIG.tamanhoMin, NOTAS_CONFIG.tamanhoMax)}px`,
      `animation-duration:${aleatorio(NOTAS_CONFIG.duracaoMin, NOTAS_CONFIG.duracaoVariac)}s`,
      `animation-delay:   ${Math.random() * NOTAS_CONFIG.delayMax}s`,
    ].join('; ');

    fragmento.appendChild(nota);
  }

  /* Insere todas as notas de uma vez no DOM */
  container.appendChild(fragmento);
}


/* ==========================================================================
   3. SCROLL REVEAL — Animação de entrada dos elementos
   Usa IntersectionObserver para detectar quando cada .reveal entra
   na viewport e adiciona a classe .visible (que ativa a transição CSS).
   ========================================================================== */

/**
 * Configuração do IntersectionObserver.
 * threshold: 0.08 significa que o elemento precisa estar 8% visível
 * para disparar a animação — evita disparos prematuros.
 */
const REVEAL_CONFIG = {
  threshold: 0.08,
};

/**
 * Inicializa o scroll reveal em todos os elementos com classe .reveal.
 * Quando um elemento entra na viewport, recebe a classe .visible.
 */
function inicializarScrollReveal() {
  /* Verifica suporte do navegador ao IntersectionObserver */
  if (!('IntersectionObserver' in window)) {
    /* Fallback: torna todos os elementos visíveis imediatamente */
    document.querySelectorAll('.reveal').forEach(function(el) {
      el.classList.add('visible');
    });
    return;
  }

  /* Cria o observer que monitora os elementos na viewport */
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        /* Adiciona .visible para disparar a transição CSS definida em style.css */
        entry.target.classList.add('visible');

        /* Para de observar o elemento após a animação (economiza recursos) */
        observer.unobserve(entry.target);
      }
    });
  }, REVEAL_CONFIG);

  /* Observa todos os elementos marcados com a classe .reveal */
  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });
}


/* ==========================================================================
   4. NAVBAR DINÂMICA
   Adiciona classe .scrolled à nav quando o usuário rola a página,
   permitindo ajustar estilo via CSS (ex: sombra mais intensa).
   ========================================================================== */

/**
 * Adiciona ou remove a classe .scrolled da navbar conforme o scroll.
 * A distância de 50px é o ponto de ativação do estado "scrolled".
 */
function inicializarNavbarDinamica() {
  const navbar = document.getElementById('navbar');

  if (!navbar) return;

  /* Limite em pixels a partir do qual a navbar muda de aparência */
  const SCROLL_LIMITE = 50;

  function atualizarNavbar() {
    if (window.scrollY > SCROLL_LIMITE) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* Usa o evento 'scroll' com passive: true para melhor performance */
  window.addEventListener('scroll', atualizarNavbar, { passive: true });

  /* Verifica estado inicial (caso a página seja carregada já rolada) */
  atualizarNavbar();
}


/* ==========================================================================
   INICIALIZAÇÃO — Executa todas as funções após o DOM estar carregado
   ========================================================================== */

/**
 * DOMContentLoaded garante que o HTML já foi parseado antes de qualquer
 * manipulação de elementos. Scripts no final do <body> já garantem isso,
 * mas é boa prática manter o listener por segurança.
 */
document.addEventListener('DOMContentLoaded', function() {

  /* 1. Atualiza o ano no rodapé (já executado no IIFE acima, mas mantido aqui
        caso o script seja movido para o <head> no futuro) */

  /* 2. Gera as notas musicais animadas no hero */
  inicializarNotasMusicais();

  /* 3. Ativa o scroll reveal nos elementos .reveal */
  inicializarScrollReveal();

  /* 4. Ativa o comportamento dinâmico da navbar */
  inicializarNavbarDinamica();

  console.info('🎵 Valsa Henlui — scripts carregados com sucesso!');
});
