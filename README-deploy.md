# VS Platform — Guia de Deploy

## Visão Geral do Projeto

Plataforma web multi-módulo para a **VS Marketing & Consultoria**.
Stack: HTML5 + CSS3 + JavaScript puro (sem framework, sem build step).
Não há backend nem banco de dados neste momento — dados persistidos via `localStorage` do navegador (MVP).

---

## Estrutura de Arquivos

```
vs-platform/
├── index.html               # Dashboard admin (VS Marketing)
├── login.html               # Tela de login
├── shared.css               # Estilos globais (importado em todas as páginas)
├── shared.js                # Scripts globais + renderSidebar()
├── configuracoes.html       # Configurações (serviços, equipe, fontes, status)
├── clientes.html
├── cliente-detalhe.html
├── crm.html
├── tarefas.html
├── calendario.html
├── financeiro.html
├── relatorios.html
├── ia.html
├── automacoes.html
├── dre.html
├── metas.html
├── lancamentos.html
├── movimentacoes.html
├── recorrencias.html
├── universidade.html
├── fornecedores.html
├── integracoes.html
├── usuarios.html
├── times.html
├── gerador-leads.html
├── setup.html
└── portal/                  # Ambiente do cliente (design dark premium)
    ├── index.html           # Portal principal com workspace switcher
    ├── onboarding.html
    ├── conteudo.html
    ├── trafego.html
    ├── landing.html
    └── crm/
        ├── dashboard_crm_vs.html
        ├── pipeline_kanban.html
        ├── lead_card.html
        ├── inbox.html
        ├── integracoes.html
        └── configuracoes.html
```

---

## Plataforma de Hospedagem Recomendada

### Opção 1 — Cloudflare Pages (RECOMENDADA)
- SSL/TLS automático (certificado renovado automaticamente)
- WAF (Web Application Firewall) incluso no plano gratuito
- Proteção DDoS nativa
- CDN global (carregamento rápido no Brasil)
- Deploy via upload de pasta ou GitHub

### Opção 2 — Netlify
- SSL automático via Let's Encrypt
- Fácil configuração de headers de segurança via `netlify.toml`
- Deploy via drag-and-drop ou GitHub

### Opção 3 — Vercel
- SSL automático
- Deploy simples via CLI ou GitHub

---

## Configuração de Segurança

### Headers HTTP obrigatórios

Configurar os seguintes headers em todas as respostas:

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://n8n.vsmarketing.online
```

### Para Netlify — arquivo `netlify.toml`

Criar na raiz do projeto:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Strict-Transport-Security = "max-age=31536000; includeSubDomains; preload"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://n8n.vsmarketing.online"

[[redirects]]
  from = "/*"
  to = "/login.html"
  status = 302
  conditions = {Role = ["admin"]}
```

### Para Cloudflare Pages — arquivo `_headers`

Criar na raiz do projeto:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://n8n.vsmarketing.online
```

---

## Redirecionamento para Login

Usuários não autenticados devem ser redirecionados para `login.html`.
O sistema usa `localStorage` com a chave `vs_user` para verificar autenticação.

Adicionar no `<head>` de todas as páginas protegidas (já implementado em algumas):

```html
<script>
  if(!localStorage.getItem('vs_user') && !location.pathname.includes('login')){
    location.replace('/login.html');
  }
</script>
```

---

## Domínio

- Domínio sugerido: `app.vsmarketing.com.br` ou `plataforma.vsmarketing.com.br`
- Portal do cliente: `app.vsmarketing.com.br/portal/`
- Configurar DNS apontando para a plataforma escolhida (Cloudflare/Netlify/Vercel)
- HTTPS forçado: redirecionar todo HTTP → HTTPS automaticamente

---

## Checklist de Segurança antes de ir ao ar

- [ ] HTTPS forçado em todas as rotas
- [ ] Certificado SSL válido e configurado
- [ ] Headers de segurança ativos (testar em: https://securityheaders.com)
- [ ] Página de erro 404 personalizada
- [ ] Nenhum arquivo `.env`, `.git` ou de configuração exposto publicamente
- [ ] `localStorage` não armazena senhas em texto puro (usar hash)
- [ ] Formulários com proteção básica contra XSS (inputs sanitizados)
- [ ] Redirecionamento para login funcionando

---

## Observação sobre Escalabilidade

O sistema atual usa `localStorage` (dados no navegador do usuário).
Para produção com múltiplos usuários reais e segurança de dados, o próximo passo é integrar:

- **Supabase** — banco de dados PostgreSQL + autenticação JWT + RLS (Row Level Security)
- **Autenticação**: roles `admin_agencia` / `cliente` / `equipe_cliente`
- Essa migração está prevista na Fase 7 do roadmap do projeto

---

## Contato Técnico

Projeto desenvolvido para: **VS Marketing & Consultoria**
Responsável: Vinicius Souza
n8n (automações): `https://n8n.vsmarketing.online`
