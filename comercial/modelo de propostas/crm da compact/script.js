const checkSvg = `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`;

const slides = [
  {
    label: "Capa",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.2rem">
        <div style="display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center"><div class="pill">Proposta CRM</div><div class="pill">Portal BJ</div></div>
        <p class="label" style="margin:0">Proposta Comercial · 2026</p>
        <h1 class="big" style="max-width:880px">Sistema de <span class="blue">CRM Comercial</span></h1>
        <p class="sub" style="max-width:620px">Plataforma para gestão de clientes, negócios, propostas, funil de vendas, relatórios e controle de acessos, integrada aos critérios de faturamento e projetos colaborativos do Portal BJ.</p>
        <div style="display:flex;gap:2rem;flex-wrap:wrap;justify-content:center;margin-top:.5rem">
          <div style="text-align:center"><div style="font-size:1.15rem;font-weight:700">R$ 10.000</div><div style="font-size:.65rem;color:rgba(255,255,255,.45);letter-spacing:.08em;text-transform:uppercase;margin-top:.1rem">Investimento total</div></div>
          <div style="text-align:center"><div style="font-size:1.15rem;font-weight:700">R$ 9.000</div><div style="font-size:.65rem;color:rgba(255,255,255,.45);letter-spacing:.08em;text-transform:uppercase;margin-top:.1rem">Desenvolvimento</div></div>
          <div style="text-align:center"><div style="font-size:1.15rem;font-weight:700">R$ 1.000</div><div style="font-size:.65rem;color:rgba(255,255,255,.45);letter-spacing:.08em;text-transform:uppercase;margin-top:.1rem">Utilização por 1 ano</div></div>
          <div style="text-align:center"><div style="font-size:1.15rem;font-weight:700">CRM</div><div style="font-size:.65rem;color:rgba(255,255,255,.45);letter-spacing:.08em;text-transform:uppercase;margin-top:.1rem">Entregável</div></div>
        </div>
        <p style="font-size:.72rem;color:rgba(255,255,255,.3);margin-top:.5rem">Use as setas ← → ou arraste para navegar</p>
      </div>`,
  },
  {
    label: "Visão Geral",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content two-col">
        <div>
          <p class="label">01 · Visão Geral</p><h2 class="mid">CRM para gestão comercial<br>e tomada de decisão</h2>
          <p class="sub" style="margin-top:.8rem;max-width:460px">A proposta contempla o desenvolvimento de um CRM próprio para centralizar informações comerciais, acompanhar o avanço de oportunidades e apoiar a gestão da EJ com indicadores confiáveis.</p>
          <p class="sub" style="margin-top:.6rem;max-width:460px;font-size:.85rem">O sistema foi pensado para reduzir perda de timing comercial, organizar histórico de atendimento e facilitar a transição anual de gestões.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:.85rem">
          ${[
            [
              "01",
              "Centralização Comercial",
              "Clientes, reuniões, e-mails, propostas e negócios organizados in um único ambiente.",
            ],
            [
              "02",
              "Gestão por Indicadores",
              "KPIs de vendas, metas, conversão e tempo médio por etapa do funil.",
            ],
            [
              "03",
              "Continuidade de Gestão",
              "Permissões por cargo e registro histórico para facilitar mudanças de equipe ao longo dos anos.",
            ],
          ]
            .map(
              ([n, t, d]) =>
                `<div class="gcard" style="display:flex;gap:1rem;align-items:flex-start"><div class="ibox">${n}</div><div><h3 style="font-size:.9rem;font-weight:700;margin-bottom:.2rem">${t}</h3><p style="font-size:.78rem;color:rgba(255,255,255,.55);line-height:1.5">${d}</p></div></div>`,
            )
            .join("")}
        </div>
      </div>`,
  },
  {
    label: "Funcionalidades",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content">
        <p class="label" style="text-align:center">02 · Funcionalidades Principais</p><h2 class="mid" style="text-align:center;margin-bottom:1.2rem">Módulos do CRM</h2>
        <div class="ga">
          ${[
            [
              "Dashboard Executivo",
              "Monitoramento de KPIs de vendas, metas, faturamento e projetos colaborativos do Portal BJ, com barra de progresso visual e semáforo de metas.",
            ],
            [
              "Clientes e Negócios",
              "Cadastro centralizado, histórico de interações, registro de reuniões, e-mails, propostas em PDF e análise de motivos de perda.",
            ],
            [
              "Funil Visual Kanban",
              "Fluxo arrastável para venda consultiva, com etapas adaptáveis, alertas de inatividade e visão rápida de oportunidades por fase.",
            ],
            [
              "Relatórios e Auditoria",
              "Relatórios de conversão por período e responsável, auditoria de evolução e cálculo de tempo médio em cada etapa do funil.",
            ],
            [
              "Administração de Acessos",
              "Controle de permissões por nível de cargo, separando Administrador e Usuário para proteção de dados sensíveis.",
            ],
            [
              "Base para Transição Anual",
              "Estrutura que preserva histórico, processos e informações comerciais mesmo com troca anual de gestão da EJ.",
            ],
          ]
            .map(
              ([t, d], i) =>
                `<div class="gcard feature-card"><div class="ibox" style="margin-bottom:.7rem">${String(i + 1).padStart(2, "0")}</div><h3>${t}</h3><p>${d}</p></div>`,
            )
            .join("")}
        </div>
      </div>`,
  },
  {
    label: "Dashboard",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content two-col">
        <div>
          <p class="label">03 · Dashboard Executivo</p><h2 class="mid">Indicadores claros para<br>acompanhar metas</h2>
          <p class="sub" style="margin-top:.8rem">O dashboard apresenta os principais KPIs comerciais em tempo real, permitindo acompanhar performance, faturamento previsto, conversões e status dos projetos colaborativos.</p>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem"><span class="ghost-pill">KPIs de vendas</span><span class="ghost-pill">Metas comerciais</span><span class="ghost-pill">Faturamento</span><span class="ghost-pill">Projetos colaborativos</span></div>
        </div>
        <div class="gcard active">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem"><h3 style="font-size:1rem">Semáforo de Metas</h3><span class="ghost-pill">Exemplo visual</span></div>
          <div class="traffic"><span class="light green"></span><strong>Meta saudável</strong><span class="mini">· acima do planejado</span></div>
          <div style="height:10px;background:rgba(255,255,255,.08);border-radius:20px;overflow:hidden;margin:.6rem 0 1rem"><div style="width:84%;height:100%;background:var(--green);border-radius:20px"></div></div>
          <div class="traffic"><span class="light yellow"></span><strong>Atenção</strong><span class="mini">· exige ação comercial</span></div>
          <div style="height:10px;background:rgba(255,255,255,.08);border-radius:20px;overflow:hidden;margin:.6rem 0 1rem"><div style="width:58%;height:100%;background:var(--yellow);border-radius:20px"></div></div>
          <div class="traffic"><span class="light red"></span><strong>Crítico</strong><span class="mini">· risco de não bater meta</span></div>
          <div style="height:10px;background:rgba(255,255,255,.08);border-radius:20px;overflow:hidden;margin:.6rem 0"><div style="width:29%;height:100%;background:var(--red);border-radius:20px"></div></div>
        </div>
      </div>`,
  },
  {
    label: "Funil Kanban",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content">
        <p class="label" style="text-align:center">04 · Funil de Vendas Visual</p><h2 class="mid" style="text-align:center">Kanban adaptado à venda consultiva</h2>
        <p class="sub" style="text-align:center;font-size:.86rem;margin:.5rem auto 0;max-width:680px">O CRM organiza os negócios por etapa, permitindo arrastar oportunidades, identificar gargalos e gerar alertas automáticos quando um lead fica inativo por tempo excessivo.</p>
        <div class="kanban">
          ${[
            ["Novo Lead", ["Indústria Alfa", "Contato via Portal BJ"]],
            ["Diagnóstico", ["Reunião agendada", "Briefing recebido"]],
            ["Proposta", ["PDF enviado", "Aguardando retorno"]],
            ["Negociação", ["Follow-up pendente", "Alerta: 7 dias sem ação"]],
            ["Fechamento", ["Contrato aprovado", "Perdido: motivo registrado"]],
          ]
            .map(
              (col, idx) =>
                `<div class="lane"><h4>${col[0]}</h4>${col[1].map((d, j) => `<div class="deal ${idx === 3 && j === 1 ? "warn" : ""} ${idx === 4 && j === 1 ? "danger" : ""}">${d}</div>`).join("")}</div>`,
            )
            .join("")}
        </div>
      </div>`,
  },
  {
    label: "Relatórios e Acessos",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content two-col">
        <div>
          <p class="label">05 · Relatórios e Auditoria</p><h2 class="mid">Medição, histórico<br>e rastreabilidade</h2>
          <p class="sub" style="margin-top:.8rem">O módulo de relatórios consolida conversões por período e responsável, além de calcular automaticamente o tempo médio em cada etapa do funil.</p>
          <div class="g2" style="margin-top:1rem">
            <div class="gcard"><h3 style="font-size:.9rem;margin-bottom:.3rem">Conversão</h3><p class="mini">Relatórios por data, responsável, etapa e resultado.</p></div>
            <div class="gcard"><h3 style="font-size:.9rem;margin-bottom:.3rem">Tempo médio</h3><p class="mini">Cálculo automático do tempo de permanência por fase.</p></div>
          </div>
        </div>
        <div>
          <p class="label">06 · Administração de Acessos</p><h2 class="mid">Permissões por nível<br>de responsabilidade</h2>
          <p class="sub" style="margin-top:.8rem">O CRM diferencia acessos de Administrador e Usuário, protegendo dados sensíveis, limitando ações críticas e facilitando a entrada e saída de membros na transição anual.</p>
          <div class="gcard active" style="margin-top:1rem">
            <div class="price-line"><span>Administrador</span><strong class="blue">Gestão total</strong></div>
            <div class="price-line"><span>Usuário</span><strong class="blue">Operação comercial</strong></div>
            <div class="price-line"><span>Dados sensíveis</span><strong class="blue">Protegidos por permissão</strong></div>
          </div>
        </div>
      </div>`,
  },
  {
    label: "Investimento",
    html: `
      <div class="orb orb-tl"></div><div class="orb orb-br"></div>
      <div class="content two-col">
        <div>
          <p class="label">07 · Investimento</p><h2 class="mid">Proposta fechada<br>em <span class="blue">R$ 10.000</span></h2>
          <p class="sub" style="margin-top:.8rem;max-width:460px">O valor contempla o desenvolvimento do CRM e a utilização do sistema por 1 ano, incluindo os módulos descritos nesta proposta.</p>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem"><span class="ghost-pill">Desenvolvimento do CRM</span><span class="ghost-pill">Utilização anual</span><span class="ghost-pill">Módulos inclusos</span></div>
        </div>
        <div class="price-main">
          <div class="price-tag">INVESTIMENTO TOTAL</div>
          <div style="margin-top:.3rem">
            <div class="price-line"><span>Desenvolvimento do CRM</span><strong>R$ 9.000</strong></div>
            <div class="price-line"><span>Utilização do sistema por 1 ano</span><strong>R$ 1.000</strong></div>
            <div class="price-line" style="font-size:1.05rem;color:#fff"><span>Total da proposta</span><strong class="blue">R$ 10.000</strong></div>
          </div>
          <p class="mini" style="margin-top:1rem">Inclui Dashboard Executivo, Clientes e Negócios, Kanban, Relatórios e Auditoria, Administração de Acessos e estrutura voltada à transição anual de gestões.</p>
        </div>
      </div>`,
  },
];

let cur = 0;
const track = document.getElementById("track");
const total = slides.length;

slides.forEach((s) => {
  const sec = document.createElement("section");
  sec.className = "slide";
  sec.style.width = 100 / total + "%";
  sec.innerHTML = s.html;
  track.appendChild(sec);
});
track.style.width = total * 100 + "%";

const dotsEl = document.getElementById("dots");
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.setAttribute("aria-label", "Slide " + (i + 1));
  d.onclick = () => goTo(i);
  dotsEl.appendChild(d);
});

function goTo(n) {
  cur = Math.max(0, Math.min(n, total - 1));
  track.style.transform = `translateX(-${(cur * 100) / total}%)`;
  document.getElementById("counter").textContent =
    String(cur + 1).padStart(2, "0") +
    " / " +
    String(total).padStart(2, "0") +
    " · " +
    slides[cur].label;
  document.getElementById("btnPrev").disabled = cur === 0;
  document.getElementById("btnNext").disabled = cur === total - 1;
  document
    .querySelectorAll(".dot")
    .forEach((d, i) => d.classList.toggle("active", i === cur));
}

function go(d) {
  goTo(cur + d);
}

window.go = go;
window.goTo = goTo;

// Eventos de Teclado (Setas)
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});

let tx = null;
document.getElementById("viewport").addEventListener(
  "touchstart",
  (e) => {
    tx = e.touches[0].clientX;
  },
  { passive: true },
);

document.getElementById("viewport").addEventListener("touchend", (e) => {
  if (tx == null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (dx < -50) go(1);
  if (dx > 50) go(-1);
  tx = null;
});

goTo(0);