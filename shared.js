/* === VS PLATFORM — SHARED SCRIPTS v2 === */

/* ── ICONS ─────────────────────────────────── */
var _SVG = {
  dashboard:'<rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" stroke-width="1.4"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.5" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.5" stroke="currentColor" stroke-width="1.4"/>',
  clients:'<circle cx="6" cy="5" r="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 13.5c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="11.5" cy="5" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M14.5 13.5c0-2.071-1.343-3.787-3.25-4.35" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  tasks:'<rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M5 8l2 2 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  calendar:'<rect x="1.5" y="3" width="13" height="11" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M5 1.5v3M11 1.5v3M1.5 7h13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  reports:'<rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M5 10V8M8 10V6M11 10V4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  university:'<path d="M8 2L1 5.5l7 3.5 7-3.5L8 2z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M1 5.5V11M4 7v3.5c0 1.5 1.8 2.5 4 2.5s4-1 4-2.5V7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  crm:'<rect x="1.5" y="3" width="3" height="10" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="6.5" y="6" width="3" height="7" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="11.5" y="1.5" width="3" height="11.5" rx="1" stroke="currentColor" stroke-width="1.4"/>',
  leads:'<path d="M8 1.5l2 4.5h4.5l-3.5 2.5 1.5 4.5L8 10.5l-4.5 3 1.5-4.5L1.5 6.5H6z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  goals:'<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="1" fill="currentColor"/>',
  finance:'<path d="M8 1.5v13M4.5 5C4.5 3.619 6.119 2.5 8 2.5s3.5 1 3.5 2.5S9.881 7.5 8 7.5 4.5 8.619 4.5 10.5s1.619 3 3.5 3 3.5-1.119 3.5-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  movements:'<rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M5 7h6M5 10h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  dre:'<path d="M2 12L5.5 8l3 3L14 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 2v12h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  suppliers:'<path d="M2 6h12M2 6l2-4h8l2 4M2 6v7a1 1 0 001 1h10a1 1 0 001-1V6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  chat:'<path d="M14 8c0 3.314-2.686 6-6 6a6.06 6.06 0 01-2.5-.536L2 14.5l.5-3A5.956 5.956 0 012 8c0-3.314 2.686-6 6-6s6 2.686 6 6z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  automations:'<path d="M2 8h3l2-5 3 10 2-5h2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  ia:'<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 9.5S6.5 11 8 11s2.5-1.5 2.5-1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="6" cy="7" r=".8" fill="currentColor"/><circle cx="10" cy="7" r=".8" fill="currentColor"/>',
  config:'<circle cx="8" cy="8" r="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.414 1.414M11.536 11.536l1.414 1.414M3.05 12.95l1.414-1.414M11.536 4.464l1.414-1.414" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  arrow:'<path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  signout:'<path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
};

function _ico(k){return '<svg class="ico" viewBox="0 0 16 16" fill="none">'+(_SVG[k]||_SVG.dashboard)+'</svg>';}
function _arw(){return '<svg class="sb-arrow" viewBox="0 0 16 16" fill="none">'+_SVG.arrow+'</svg>';}

/* ── SIDEBAR RENDERER ─────────────────────── */
function renderSidebar(activePage){
  var p = activePage||'dashboard';
  var u = {}; try{u=JSON.parse(localStorage.getItem('vs_user')||'{}');}catch(e){}
  var name=u.name||'Vinicius', role=u.role||'Admin', init=name.charAt(0).toUpperCase();

  function it(iconKey,label,href,id,badge){
    var a=(p===id)?' active':'';
    var b=badge?'<span class="sb-badge">'+badge+'</span>':'';
    return '<a href="'+href+'" class="sb-item'+a+'">'+_ico(iconKey)+label+b+'</a>';
  }
  function si(id,label,href){
    return '<a href="'+href+'" class="sb-sub-item'+(p===id?' active':'')+'"><span class="sb-sub-dot"></span>'+label+'</a>';
  }
  function gr(iconKey,label,ids,children){
    var open=ids.indexOf(p)>=0;
    return '<div class="sb-group-hd'+(open?' open':'')+'" onclick="toggleGroup(this)">'+_ico(iconKey)+label+_arw()+'</div><div class="sb-sub'+(open?' open':'')+'">'+children+'</div>';
  }

  var html =
    '<div class="sb-brand"><div class="sb-logo"><div class="sb-logo-mark">VS</div><div class="sb-logo-text"><div class="sb-logo-name">VS Marketing</div><div class="sb-logo-sub">Plataforma</div></div></div></div>'+
    '<div class="sb-nav">'+

    it('dashboard','Dashboard','index.html','dashboard')+

    '<div class="sb-section" style="color:var(--blue);opacity:.7">Área do Cliente</div>'+
    gr('clients','Clientes',['clientes','cliente-detalhe'],
      si('clientes','Todos os Clientes','clientes.html')+
      si('cliente-detalhe','Detalhe do Cliente','cliente-detalhe.html')
    )+
    it('tasks','Tarefas','tarefas.html','tarefas')+
    it('calendar','Calendário','calendario.html','calendario')+
    it('reports','Relatórios','relatorios.html','relatorios')+
    it('university','Universidade','universidade.html','universidade')+

    '<div class="sb-section" style="color:var(--amber);opacity:.7">CRM Comercial</div>'+
    it('crm','Pipeline / CRM','crm.html','crm')+
    it('leads','Gerador de Leads','gerador-leads.html','leads')+
    it('goals','Metas','metas.html','metas')+

    '<div class="sb-section" style="color:var(--green);opacity:.7">Financeiro</div>'+
    it('finance','Visão Geral','financeiro.html','financeiro')+
    gr('movements','Movimentações',['movimentacoes','recorrencias','lancamentos'],
      si('lancamentos','Lançamentos Futuros','lancamentos.html')+
      si('movimentacoes','Movimentações','movimentacoes.html')+
      si('recorrencias','Recorrências','recorrencias.html')
    )+
    it('dre','DRE','dre.html','dre')+
    it('suppliers','Fornecedores','fornecedores.html','fornecedores')+

    '<div class="sb-section" style="color:var(--red);opacity:.7">Comunicação & IA</div>'+
    it('chat','Chat / Inbox','chat.html','chat')+
    it('automations','Automações','automacoes.html','automacoes')+
    it('ia','Vivian IA','ia.html','ia')+

    '<div class="sb-section">Configurações</div>'+
    gr('config','Configurações',['config','config-servicos','config-equipe','config-fontes','config-status','integracoes','usuarios','times'],
      si('config','Agência','configuracoes.html')+
      si('config-servicos','Serviços/Produtos','configuracoes.html?tab=servicos')+
      si('config-equipe','Equipe','configuracoes.html?tab=equipe')+
      si('config-fontes','Fontes do Lead','configuracoes.html?tab=fontes')+
      si('config-status','Status do Lead','configuracoes.html?tab=status')+
      si('integracoes','Integrações','integracoes.html')+
      si('usuarios','Usuários','usuarios.html')+
      si('times','Times','times.html')
    )+

    '</div>'+ // end sb-nav
    '<div class="sb-footer"><div class="sb-avatar-row">'+
    '<div class="sb-avatar">'+init+'</div>'+
    '<div class="sb-avatar-info"><div class="sb-avatar-name">'+name+'</div><div class="sb-avatar-role">'+role+'</div></div>'+
    '<a href="login.html" class="sb-signout" title="Sair"><svg width="14" height="14" viewBox="0 0 16 16" fill="none">'+_SVG.signout+'</svg></a>'+
    '</div></div>';

  var el=document.querySelector('.sidebar');
  if(el) el.innerHTML=html;
}

/* ── TOGGLE GROUP ─────────────────────────── */
function toggleGroup(el){
  var isOpen=el.classList.contains('open');
  el.classList.toggle('open');
  var sub=el.nextElementSibling;
  if(sub&&sub.classList.contains('sb-sub')) sub.classList.toggle('open',!isOpen);
}

/* ── AUTO-OPEN ACTIVE GROUP ──────────────── */
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.sb-sub .sb-sub-item.active').forEach(function(item){
    var sub=item.closest('.sb-sub');
    if(sub){
      sub.classList.add('open');
      var hd=sub.previousElementSibling;
      if(hd&&hd.classList.contains('sb-group-hd')) hd.classList.add('open');
    }
  });
});

/* ── MODAL HELPERS ───────────────────────── */
function openModal(id){var m=document.getElementById(id);if(m)m.classList.add('open');}
function closeModal(id){var m=document.getElementById(id);if(m)m.classList.remove('open');}
document.addEventListener('click',function(e){
  if(e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});
