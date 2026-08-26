/* ===================================================
   ADS — Script Principal
   Tela 1: Apresentação | Tela 2: Quiz | Tela 3: Resultado
   =================================================== */

'use strict';

/* ---------- DADOS ---------- */
const COMPANIES = {
  cascavel: [
    { name: 'TOTVS (regional)', area: 'ERP, sistemas de gestão empresarial' },
    { name: 'Aliare', area: 'Software para agronegócio e cooperativas' },
    { name: 'Globoaves', area: 'Tecnologia aplicada ao setor avícola' },
    { name: 'Unimed Cascavel', area: 'Sistemas de saúde e TI hospitalar' },
    { name: 'Z4A Tecnologia', area: 'Desenvolvimento de software sob medida' },
  ],
  brasil: [
    { name: 'Nubank', area: 'Fintech — sistemas financeiros digitais' },
    { name: 'Mercado Livre', area: 'E-commerce e marketplace digital' },
    { name: 'Itaú Unibanco', area: 'Tecnologia bancária e segurança digital' },
    { name: 'Stone', area: 'Pagamentos digitais e infraestrutura' },
    { name: 'Globo', area: 'Streaming, plataformas digitais e IA' },
    { name: 'IBM Brasil', area: 'Cloud, dados e consultoria em TI' },
    { name: 'Accenture', area: 'Consultoria de tecnologia e transformação digital' },
  ],
  remoto: [
    { name: 'Startups de todo o Brasil', area: 'Desenvolvimento web, mobile e dados' },
    { name: 'Empresas internacionais', area: 'Projetos em inglês via plataformas remotas' },
    { name: 'Freelancing', area: 'Sites, apps e sistemas por conta própria' },
    { name: 'Toptal / Turing / Upwork', area: 'Plataformas globais de trabalho remoto' },
  ],
};

const PATHS = {
  frontend: {
    emoji: '🎨',
    title: 'Front-End',
    desc: 'Você cria tudo que o usuário vê: botões, cores, animações e layouts. É a ponte entre o design e o código.',
    skills: ['HTML, CSS e JavaScript', 'Frameworks como React ou Vue', 'Design responsivo (funciona no celular e no PC)', 'Boa comunicação com designers', 'Atenção a detalhes visuais'],
  },
  backend: {
    emoji: '⚙️',
    title: 'Back-End',
    desc: 'Você programa a lógica por trás dos sistemas — o que acontece quando o usuário clica em "comprar" ou "enviar".',
    skills: ['Linguagens como Java, Python ou Node.js', 'Banco de dados (MySQL, PostgreSQL)', 'APIs — comunicação entre sistemas', 'Segurança e autenticação', 'Raciocínio lógico forte'],
  },
  fullstack: {
    emoji: '🚀',
    title: 'Full Stack',
    desc: 'O profissional que faz as duas coisas: entende de visual (front-end) e de servidores (back-end). Resolve o projeto de ponta a ponta.',
    skills: ['Domínio de linguagens variadas', 'Banco de dados', 'Conhecimento da infraestrutura web', 'Resolução complexa de problemas', 'Liderança técnica'],
  },
  analista: {
    emoji: '🧠',
    title: 'Analista de Sistemas',
    desc: 'Faz a ponte entre a equipe de tecnologia e os clientes. Entende a regra de negócio e traduz em requisitos pro software.',
    skills: ['Levantamento de requisitos', 'UML e diagramação de processos', 'Comunicação assertiva', 'Entendimento do negócio do cliente', 'Documentação de software'],
  },
  qa: {
    emoji: '🧪',
    title: 'QA / Tester',
    desc: 'O "caçador de bugs". Você testa tudo antes de ir para o ar, garantindo a melhor qualidade e que o sistema não vai travar.',
    skills: ['Testes automatizados e manuais', 'Atenção aos mínimos detalhes', 'Conhecimento de ferramentas de teste (Selenium, Cypress)', 'Planejamento de cenários', 'Garantia de qualidade (QA)'],
  },
  uxui: {
    emoji: '✨',
    title: 'UX/UI Designer',
    desc: 'Você foca na experiência do usuário, desenhando telas que não apenas são bonitas, mas super fáceis e intuitivas de usar.',
    skills: ['Ferramentas de prototipação (Figma)', 'Psicologia das cores', 'Pesquisa com usuários', 'Acessibilidade', 'Design de interação'],
  },
  mobile: {
    emoji: '📱',
    title: 'Mobile Developer',
    desc: 'Você cria apps para celular — Android, iPhone ou ambos. O WhatsApp, Instagram e Uber foram feitos por devs mobile.',
    skills: ['React Native ou Flutter', 'Kotlin (Android) ou Swift (iOS)', 'UX para telas pequenas', 'Publicar apps na Play Store / App Store', 'Performance e bateria do dispositivo'],
  },
  dados: {
    emoji: '📊',
    title: 'Analista de Dados',
    desc: 'Você transforma números em decisões. Empresas usam dados para tudo — de quais produtos vender a como evitar fraudes.',
    skills: ['SQL para consultar bancos de dados', 'Python com pandas', 'Visualização (dashboards, PowerBI)', 'Estatística básica', 'Storytelling com dados'],
  },
  seguranca: {
    emoji: '🔒',
    title: 'Segurança da Informação',
    desc: 'Você protege sistemas contra invasões, roubos de dados e ataques cibernéticos. Uma das áreas que mais cresce no mundo.',
    skills: ['Redes e protocolos de comunicação', 'Testes de penetração (pentest)', 'Criptografia e autenticação', 'Análise de vulnerabilidades', 'Resposta a incidentes'],
  },
  cloud: {
    emoji: '☁️',
    title: 'Cloud & DevOps',
    desc: 'Você garante que os sistemas fiquem no ar, escalem quando há muito acesso e sejam entregues de forma ágil.',
    skills: ['AWS, Google Cloud ou Azure', 'Docker e Kubernetes', 'CI/CD — automação de entregas', 'Monitoramento e alertas', 'Infraestrutura como código'],
  },
};

const QUESTIONS = [
  {
    id: 1,
    type: 'multiple',
    text: 'O que significa a sigla ADS?',
    options: [
      { letter: 'A', text: 'Análise e Desenvolvimento de Sistemas', correct: true },
      { letter: 'B', text: 'Administração de Serviços', correct: false },
      { letter: 'C', text: 'Automação de Dados e Software', correct: false },
      { letter: 'D', text: 'Arquitetura de Sistemas Digitais', correct: false },
    ],
  },
  {
    id: 2,
    type: 'multiple',
    text: "O que é um site?",
    options: [
      { letter: 'A', text: 'Uma página que pode ser acessada pela internet', correct: true },
      { letter: 'B', text: 'Uma página que só pode ser vista no celular', correct: false },
      { letter: 'C', text: 'Uma página que só pode ser vista no computador', correct: false },
      { letter: 'D', text: 'Uma página que só pode ser vista no tablet', correct: false },
    ],
  },
  {
    id: 3,
    type: 'multiple',
    text: 'O que significa programar um computador?',
    options: [
      { letter: 'A', text: 'Escrever instruções para o computador executar', correct: true },
      { letter: 'B', text: 'Apagar arquivos do computador', correct: false },
      { letter: 'C', text: 'Instalar programas no computador', correct: false },
      { letter: 'D', text: 'Tirar fotos com o computador', correct: false },
    ],
  },
  {
    id: 4,
    type: 'multiple',
    text: 'Para que serve um banco de dados?',
    options: [
      { letter: 'A', text: 'Para guardar informações de forma organizada', correct: true },
      { letter: 'B', text: 'Para criar sites', correct: false },
      { letter: 'C', text: 'Para consertar computadores', correct: false },
      { letter: 'D', text: 'Para programar robôs', correct: false },
    ],
  },
  {
    id: 5,
    type: 'multiple',
    text: 'O que faz um desenvolvedor de aplicativos?',
    options: [
      { letter: 'A', text: 'Cria aplicativos para celular e tablet', correct: true },
      { letter: 'B', text: 'Conserta o hardware dos computadores', correct: false },
      { letter: 'C', text: 'Cria apresentações de slides', correct: false },
      { letter: 'D', text: 'Vende produtos de tecnologia', correct: false },
    ],
  },
  {
    id: 6,
    type: 'multiple',
    text: 'O que é a internet?',
    options: [
      { letter: 'A', text: 'Uma rede mundial de computadores conectados', correct: true },
      { letter: 'B', text: 'Uma rede de computadores conectados apenas na minha casa', correct: false },
      { letter: 'C', text: 'Uma rede de computadores conectados apenas na minha rua', correct: false },
      { letter: 'D', text: 'Uma rede de computadores conectados apenas no meu bairro', correct: false },
    ],
  },
  {
    id: 7,
    type: 'text',
    text: 'Cite uma empresa que usa tecnologia para facilitar a vida das pessoas',
    placeholder: 'Ex: iFood, Uber, Nubank…',
  },
];

/* ---------- ESTADO ---------- */
let state = {
  currentQ: 0,
  score: 0,
  answers: [],
  timerInterval: null,
  secondsLeft: 120,
  quizDone: false,
};

/* ---------- ELEMENTOS ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ---------- NAV ---------- */
function initNav() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks = $('#nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Fecha menu ao clicar num link
  $$('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });
}

/* ---------- FADE IN ON SCROLL ---------- */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay) || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  $$('.fade-in-up').forEach((el) => observer.observe(el));
}

/* ---------- PARTÍCULAS HERO ---------- */
function initParticles() {
  const container = $('#hero-particles');
  if (!container) return;
  const symbols = ['</', '/>', '{', '}', '=>', '[]', '()', '&&', '||', '0', '1'];
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    span.className = 'particle mono';
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.cssText = `
      position:absolute;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      font-size:${0.7 + Math.random() * 0.7}rem;
      color:rgba(96,165,250,${0.05 + Math.random() * 0.12});
      animation:floatParticle ${6 + Math.random() * 8}s ease-in-out infinite;
      animation-delay:${Math.random() * 6}s;
      pointer-events:none;
      user-select:none;
    `;
    container.appendChild(span);
  }

  if (!document.querySelector('#particle-style')) {
    const style = document.createElement('style');
    style.id = 'particle-style';
    style.textContent = `
      #hero-particles { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
      @keyframes floatParticle {
        0%,100% { transform: translateY(0) rotate(0deg); opacity:.6; }
        50% { transform: translateY(-30px) rotate(10deg); opacity:1; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ---------- FILTRO EMPRESAS ---------- */
function initCompanyFilter() {
  const list = $('#companies-list');
  if (!list) return;

  function renderCompanies(filter) {
    const items = COMPANIES[filter] || [];
    list.innerHTML = items
      .map(
        (c) => `
      <div class="company-item">
        <div>
          <strong>${c.name}</strong>
          <span>Área: ${c.area}</span>
        </div>
      </div>`
      )
      .join('');
  }

  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCompanies(btn.dataset.filter);
    });
  });

  renderCompanies('cascavel');
}

/* ---------- TABS DA GRADE CURRICULAR ---------- */
function initTabs() {
  const tabBtns = $$('.tab-btn');
  const tabPanels = $$('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover active de todos os botoes
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      // Adicionar no clicado
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Esconder todos os paineis
      tabPanels.forEach(p => {
        p.classList.remove('active');
        p.classList.add('hidden-panel');
      });

      // Mostrar o painel correspondente
      const targetId = btn.getAttribute('aria-controls');
      const targetPanel = $('#' + targetId);
      if (targetPanel) {
        targetPanel.classList.remove('hidden-panel');
        targetPanel.classList.add('active');
      }
    });
  });
}

/* ---------- MODAL CAMINHOS ---------- */
function initPathModal() {
  const overlay = $('#path-modal');
  const closeBtn = $('#modal-close');

  function openModal(key) {
    const data = PATHS[key];
    if (!data) return;
    $('#modal-emoji').textContent = data.emoji;
    $('#modal-title').textContent = data.title;
    $('#modal-desc').textContent = data.desc;
    $('#modal-skills').innerHTML = data.skills.map((s) => `<li>${s}</li>`).join('');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  $$('.path-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.path));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.path);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !overlay.classList.contains('hidden')) closeModal(); });

  $('#modal-quiz-link').addEventListener('click', () => {
    closeModal();
    setTimeout(() => showScreen('presentation'), 50);
  });
}

/* ---------- TELAS ---------- */
function showScreen(screen) {
  $('#screen-presentation').classList.toggle('hidden', screen !== 'presentation');
  $('#screen-quiz').classList.toggle('hidden', screen !== 'quiz');
  $('#screen-result').classList.toggle('hidden', screen !== 'result');
  $('#navbar').classList.toggle('hidden', screen !== 'presentation');
  $('#footer').classList.toggle('hidden', screen !== 'presentation');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- QUIZ ---------- */
function generateVoucherCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ADS-2026-';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

function startTimer() {
  const timerEl = $('#quiz-timer');
  const timerVal = $('#timer-value');
  state.secondsLeft = 120;
  timerVal.textContent = formatTime(state.secondsLeft);

  state.timerInterval = setInterval(() => {
    state.secondsLeft--;
    timerVal.textContent = formatTime(state.secondsLeft);
    timerEl.classList.toggle('urgent', state.secondsLeft <= 20);

    if (state.secondsLeft <= 0) {
      clearInterval(state.timerInterval);
      endQuiz();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerInterval);
}

function renderQuestion() {
  const q = QUESTIONS[state.currentQ];
  const total = QUESTIONS.length;

  // Progresso
  $('#quiz-progress-text').textContent = `Pergunta ${state.currentQ + 1} de ${total}`;
  $('#quiz-q-number').textContent = `Q${state.currentQ + 1}`;
  $('#quiz-question-text').textContent = q.text;
  $('#quiz-progress-bar').style.width = `${((state.currentQ + 1) / total) * 100}%`;
  $('#quiz-progress-bar').parentElement.setAttribute('aria-valuenow', state.currentQ + 1);
  $('#quiz-score-live').textContent = `Pontos: ${state.score}`;
  $('#quiz-next-btn').disabled = true;
  $('#quiz-next-btn').textContent = state.currentQ < total - 1 ? 'Próxima →' : 'Ver resultado →';

  const optionsEl = $('#quiz-options');
  const inputWrap = $('#quiz-input-wrap');

  if (q.type === 'multiple') {
    optionsEl.classList.remove('hidden');
    inputWrap.classList.add('hidden');
    
    // Copiar e embaralhar as opções
    const shuffledOptions = [...q.options];
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    const letters = ['A', 'B', 'C', 'D'];

    optionsEl.innerHTML = shuffledOptions
      .map(
        (opt, index) => `
      <button class="quiz-option" data-correct="${opt.correct}" aria-label="Opção ${letters[index]}: ${opt.text}">
        <span class="option-letter">${letters[index]}</span>
        <span>${opt.text}</span>
      </button>`
      )
      .join('');

    optionsEl.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => handleOptionClick(btn));
    });
  } else {
    optionsEl.classList.add('hidden');
    inputWrap.classList.remove('hidden');
    const input = $('#quiz-text-answer');
    input.value = '';
    input.focus();
    input.oninput = () => {
      const val = input.value.trim();
      $('#quiz-next-btn').disabled = val.length < 2;
    };
  }

  // Animação de entrada
  const card = $('#quiz-question-card');
  card.style.opacity = '0';
  card.style.transform = 'translateX(30px)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity .3s, transform .3s';
    card.style.opacity = '1';
    card.style.transform = 'none';
  });
}

function handleOptionClick(btn) {
  const optionsEl = $('#quiz-options');
  const allBtns = optionsEl.querySelectorAll('.quiz-option');

  allBtns.forEach((b) => {
    b.classList.remove('selected');
    b.classList.add('disabled');
    b.setAttribute('aria-disabled', 'true');
  });
  btn.classList.add('selected');

  const isCorrect = btn.dataset.correct === 'true';

  setTimeout(() => {
    allBtns.forEach((b) => {
      if (b.dataset.correct === 'true') b.classList.add('correct');
      else if (b.classList.contains('selected')) b.classList.add('wrong');
    });
    if (isCorrect) state.score++;
    $('#quiz-score-live').textContent = `Pontos: ${state.score}`;
    $('#quiz-next-btn').disabled = false;
  }, 500);
}

function handleNextQuestion() {
  const q = QUESTIONS[state.currentQ];

  // Questão de texto — valida e pontua
  if (q.type === 'text') {
    const val = $('#quiz-text-answer').value.trim();
    if (val.length >= 2) state.score++;
  }

  state.currentQ++;

  if (state.currentQ >= QUESTIONS.length) {
    stopTimer();
    endQuiz();
  } else {
    renderQuestion();
  }
}

function endQuiz() {
  stopTimer();
  state.quizDone = true;
  renderResult();
  showScreen('result');
}

function renderResult() {
  const total = QUESTIONS.length;
  const score = state.score;
  const pct = Math.round((score / total) * 100);
  const won = score >= 4;
  const card = $('#result-card');

  let html = '';

  if (won) {
    const code = generateVoucherCode();
    html = `
      <div class="result-emoji">🏆</div>
      <p class="result-tag win">✓ PARABÉNS!</p>
      <h2 class="result-title">Você desbloqueou um bombom!</h2>
      <div class="result-score">${score}/${total}</div>
      <p class="result-pct">${pct}% de acerto</p>
      <p class="result-msg">Excelente! Você mostrou que tem perfil para a área de tecnologia.<br />Retire seu prêmio com o voucher abaixo. 🍫</p>
      <div class="voucher-box">
        <p class="voucher-title">🎟️ VOUCHER DE BOMBOM</p>
        <p class="voucher-code">${code}</p>
        <p class="voucher-detail">${score} acerto${score > 1 ? 's' : ''} · ${pct}% · Válido apenas hoje</p>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary" id="candy-btn">Ganhei meu bombom 🍫</button>
        <button class="btn" style="border:1px solid var(--border);color:var(--muted)" id="retry-btn">Fazer novamente</button>
      </div>
    `;
  } else {
    const msgs = [
      'Não desanime! Agora você já conhece mais sobre ADS — tente de novo!',
      'Todo especialista já foi iniciante. Dê uma lida no site e tente novamente!',
      'Quase lá! Revise o conteúdo e mostre do que você é capaz.',
    ];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    html = `
      <div class="result-emoji">💪</div>
      <p class="result-tag lose">VOCÊ ESTÁ COMEÇANDO!</p>
      <h2 class="result-title">Continue assim!</h2>
      <div class="result-score">${score}/${total}</div>
      <p class="result-pct">${pct}% de acerto</p>
      <p class="result-msg">${msg}</p>
      <div class="result-actions">
        <button class="btn btn-primary" id="retry-btn">Tentar novamente 🔄</button>
        <button class="btn" style="border:1px solid var(--border);color:var(--muted)" id="back-home-btn">Voltar ao início</button>
      </div>
    `;
  }

  card.innerHTML = html;

  // Animação de entrada
  card.style.opacity = '0';
  card.style.transform = 'scale(.96)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity .5s, transform .5s';
    card.style.opacity = '1';
    card.style.transform = 'none';
  });

  // Eventos
  const retryBtn = $('#retry-btn');
  if (retryBtn) retryBtn.addEventListener('click', resetQuiz);

  const backBtn = $('#back-home-btn');
  if (backBtn) backBtn.addEventListener('click', () => { resetQuiz(); showScreen('presentation'); });

  const candyBtn = $('#candy-btn');
  if (candyBtn) {
    candyBtn.addEventListener('click', () => {
      $('#candy-modal').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      $('#candy-modal-close').focus();
    });
  }
}

function resetQuiz() {
  stopTimer();
  state = {
    currentQ: 0,
    score: 0,
    answers: [],
    timerInterval: null,
    secondsLeft: 120,
    quizDone: false,
  };
  startQuiz();
}

function startQuiz() {
  showScreen('quiz');
  renderQuestion();
  startTimer();
}

function initQuiz() {
  // Botão CTA → iniciar quiz
  $('#start-quiz-btn').addEventListener('click', startQuiz);

  // Botão próxima
  $('#quiz-next-btn').addEventListener('click', () => {
    if (!$('#quiz-next-btn').disabled) handleNextQuestion();
  });

  // Botão voltar no quiz
  $('#quiz-back-btn').addEventListener('click', () => {
    stopTimer();
    state = { currentQ: 0, score: 0, answers: [], timerInterval: null, secondsLeft: 120, quizDone: false };
    showScreen('presentation');
    setTimeout(initScrollAnimations, 100);
  });

  // Modal bombom — fechar
  $('#candy-modal-close').addEventListener('click', () => {
    $('#candy-modal').classList.add('hidden');
    document.body.style.overflow = '';
  });
  $('#candy-modal').addEventListener('click', (e) => {
    if (e.target === $('#candy-modal')) {
      $('#candy-modal').classList.add('hidden');
      document.body.style.overflow = '';
    }
  });
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollAnimations();
  initParticles();
  initCompanyFilter();
  initTabs();
  initPathModal();
  initQuiz();
});
