// Tradução (i18n.js); sem ela, o texto fica em português.
const tr = window.t || (texto => texto);

// ─── SCROLL REVEAL (único, usando IntersectionObserver) ───────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.05,
  rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll('.reveal, .fade-in').forEach(el => revealObserver.observe(el));

// Cards entram com um leve efeito de profundidade, em sequência, ao aparecer na tela.
document.querySelectorAll('.filosofia-card, .resultado-card, .certificado-card, .projeto-card, .depoimento-card, .idioma-card').forEach((el, index) => {
  el.classList.add('reveal-card');
  el.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
  revealObserver.observe(el);
});


// ─── CONTADOR ANIMADO (via IntersectionObserver, reanima ao voltar) ────────────
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".numero").forEach(counter => {
        const target = +counter.getAttribute("data-valor");
        let count = 0;
        counter.innerText = "0";

        const update = () => {
          const increment = target / 80;
          if (count < target) {
            count = Math.min(count + increment, target);
            counter.innerText = Math.floor(count);
            requestAnimationFrame(update);
          } else {
            counter.innerText = target;
          }
        };
        update();
      });
    }
  });
}, { threshold: 0.3 });

const resultadosSection = document.getElementById("resultados");
if (resultadosSection) counterObserver.observe(resultadosSection);


// ─── NAVBAR: oculta ao scrollar para baixo, aparece ao subir ──────────────────
let lastScrollY = 0;
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const current = window.scrollY;

  if (current > lastScrollY && current > 80) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }

  // active link highlight
  document.querySelectorAll('section[id]').forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top <= 120 && top > -200) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${section.id}`) {
          link.classList.add('active');
        }
      });
    }
  });

  lastScrollY = current;
  backToTop?.classList.toggle('show', current > 520);
}, { passive: true });

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


// ─── MENU MOBILE: toggle ──────────────────────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle?.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
});

// Fechar menu ao clicar em link (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});


// ─── ÍCONES NAS TAGS DOS PROJETOS ─────────────────────────────────────────────
const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const TAG_ICONS = {
  'HTML': 'html5/html5-original', 'CSS': 'css3/css3-original', 'JavaScript': 'javascript/javascript-original',
  'React': 'react/react-original', 'Firebase': 'firebase/firebase-original', 'Node.js': 'nodejs/nodejs-original',
  'Java': 'java/java-original', 'Spring Boot': 'spring/spring-original', 'PostgreSQL': 'postgresql/postgresql-original',
  'Docker': 'docker/docker-original', 'Python': 'python/python-original', 'FastAPI': 'fastapi/fastapi-original',
  'Pandas': 'pandas/pandas-original', 'scikit-learn': 'scikitlearn/scikitlearn-original', 'Next.js': 'nextjs/nextjs-original',
  'TypeScript': 'typescript/typescript-original', 'C#': 'csharp/csharp-original', '.NET': 'dotnetcore/dotnetcore-original',
  'React Native': 'react/react-original'
};
document.querySelectorAll('.card .tags li').forEach(li => {
  const icon = TAG_ICONS[li.textContent.trim()];
  if (!icon) return;
  const img = new Image();
  img.src = `${DEV}${icon}.svg`;
  img.alt = '';
  img.loading = 'lazy';
  if (icon.startsWith('nextjs') || icon.startsWith('pandas')) img.className = 'inv'; // ícones escuros
  li.prepend(img);
});

// ─── MAPA: passar o mouse no estado destaca o nome na lista, e vice-versa ──────
document.querySelectorAll('.mapa .atendido, .mapa-lista li').forEach(el => {
  const par = document.querySelectorAll(`.mapa [data-uf="${el.dataset.uf}"]`);
  el.addEventListener('pointerenter', () => par.forEach(p => p.classList.add('foco')));
  el.addEventListener('pointerleave', () => par.forEach(p => p.classList.remove('foco')));
});

// ─── CASE: carrega o vídeo só ao clicar ───────────────────────────────────────
document.querySelectorAll('.case-play').forEach(btn => {
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
    iframe.title = 'Case Ana Luiza Fernandes';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    btn.replaceChildren(iframe);
  }, { once: true });
});

// ─── DEPOIMENTOS: se a imagem não carregar, o card continua com o texto ───────
document.querySelectorAll('.depoimento-card img').forEach(img => {
  img.addEventListener('error', () => img.remove());
});

// ─── ORÇAMENTO: pop-up com briefing que abre o WhatsApp ───────────────────────
const WHATS = '554691183094';
const TIPOS = {
  site: ['Site ou landing page', ['Formulário de contato', 'Botão de WhatsApp', 'Galeria ou portfólio', 'Blog', 'Mais de um idioma', 'SEO (aparecer no Google)']],
  ecommerce: ['E-commerce', ['Catálogo de produtos', 'Pagamento online', 'Cálculo de frete', 'Controle de estoque', 'Painel administrativo', 'Cupons de desconto']],
  sistema: ['Sistema web', ['Login de usuários', 'Dashboard e relatórios', 'Painel administrativo', 'Agendamentos', 'Cadastro de clientes', 'Integração com outro sistema']],
  automacao: ['Automação e chatbot', ['Chatbot no WhatsApp', 'Respostas automáticas', 'Integração com planilhas', 'Envio de e-mails', 'Relatórios automáticos']],
  jogo: ['Jogo web', ['Quiz ou perguntas', 'Ranking', 'Pontuação e conquistas', 'Login de jogadores']],
  dominio: ['Domínio e publicação', ['Registrar um domínio novo', 'Apontar um domínio que já tenho (DNS)', 'Certificado HTTPS (cadeado)', 'E-mail profissional (@meudominio)', 'Publicar site feito com IA ou outra ferramenta', 'Migrar de hospedagem', 'Redirecionamentos (www, endereço antigo)']],
  outro: ['Outro tipo de projeto', []]
};

const orcModal = document.getElementById('orcModal');
const orcForm = document.getElementById('orcForm');
let orcFoco = null;

function orcExtras(tipo) {
  const fs = document.getElementById('orcExtras');
  const lista = (TIPOS[tipo] || [, []])[1];
  fs.hidden = lista.length === 0;
  fs.querySelector('.orc-checks').innerHTML = lista.map(f =>
    `<label class="orc-check"><input type="checkbox" name="extra" value="${f}"><span>${tr(f)}</span></label>`).join('');
}

function abrirOrcamento(tipo = '') {
  if (!orcModal) return;
  orcFoco = document.activeElement;
  orcForm.reset();
  document.getElementById('orcErro').hidden = true;
  const radio = orcForm.querySelector(`input[name="tipo"][value="${tipo}"]`);
  if (radio) radio.checked = true;
  orcExtras(radio ? tipo : '');
  orcModal.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => (radio ? orcForm.nome : orcForm.querySelector('input[name="tipo"]')).focus(), 50);
}

function fecharOrcamento() {
  orcModal.hidden = true;
  document.body.style.overflow = '';
  orcFoco?.focus?.();
}

document.addEventListener('click', e => {
  const gatilho = e.target.closest('[data-orcamento]');
  if (gatilho) { e.preventDefault(); abrirOrcamento(gatilho.dataset.orcamento); return; }
  if (e.target.closest('[data-orc-close]') || e.target === orcModal) fecharOrcamento();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && orcModal && !orcModal.hidden) fecharOrcamento();
});

orcForm?.addEventListener('change', e => {
  if (e.target.name === 'tipo') orcExtras(e.target.value);
});

orcForm?.telefone.addEventListener('input', e => {
  // número de fora do Brasil: começa com + e fica sem a máscara
  if (e.target.value.trim().startsWith('+')) {
    e.target.value = '+' + e.target.value.replace(/[^\d ]/g, '').trimStart().slice(0, 20);
    return;
  }
  const d = e.target.value.replace(/\D/g, '').slice(0, 11);
  e.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}`
    : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
});

orcForm?.addEventListener('submit', e => {
  e.preventDefault();
  const f = orcForm;
  const tipo = f.querySelector('input[name="tipo"]:checked')?.value;
  const nome = f.nome.value.trim();
  const tel = f.telefone.value.trim();
  const erro = document.getElementById('orcErro');
  const falha = !tipo ? 'Escolha o tipo de projeto.'
    : !nome ? 'Informe seu nome.'
    : tel.replace(/\D/g, '').length < (tel.startsWith('+') ? 8 : 10) ? 'Informe um WhatsApp com DDD.'
    : !f.ideia.value.trim() ? 'Conte um pouco da sua ideia.'
    : '';
  erro.hidden = !falha;
  erro.textContent = tr(falha);
  if (falha) return;

  const extras = [...f.querySelectorAll('input[name="extra"]:checked')].map(i => tr(i.value)).join(', ');
  const linhas = [
    ['Projeto', tr(TIPOS[tipo][0])], ['Nome', nome], ['WhatsApp', tel], ['E-mail', f.email.value.trim()],
    ['Ideia', f.ideia.value.trim()], ['Funcionalidades', extras], ['Prazo', f.prazo.value],
    ['Investimento', f.orcamento.value], ['Identidade visual', f.identidade.value], ['Referência', f.referencia.value.trim()]
  ].filter(([, v]) => v).map(([k, v]) => `*${tr(k)}:* ${v}`);

  const msg = `${tr('Olá! Quero um orçamento.')}\n\n${linhas.join('\n')}`;
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank');
  fecharOrcamento();
});
