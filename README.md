# KITADI BUSINESS — Website v1.0

A KITADI BUSINESS compra ouro ao cliente. O website tem um único percurso comercial:
**Quero vender o meu ouro** → questionário → resumo → WhatsApp.

Stack: HTML5 + CSS3 + JavaScript vanilla. Sem framework, sem build, sem backend, sem dependências obrigatórias.

---

## Abrir localmente

```bash
cd /home/coelho/kitadi-business
python3 -m http.server 8110
# http://127.0.0.1:8110/index.html
```

Também abre com duplo clique em `index.html`, mas nesse modo as fontes Google podem não carregar
sem internet (o site continua legível — cai para Georgia/system-ui).

---

## Ficheiros

```
kitadi-business/
├── index.html       página principal (hero, categorias, questionário, rodapé)
├── styles.css       identidade visual e layout responsivo
├── app.js           CONFIG + motor do questionário + geração do link WhatsApp
├── termos.html      Termos e Condições (RASCUNHO — validar antes de publicar)
├── privacidade.html Política de Privacidade (RASCUNHO — validar antes de publicar)
├── assets/
│   ├── kitadi-reference-poster.jpeg   cartaz original recebido
│   ├── ouro-hero.jpg                  recorte horizontal do cartaz (desktop)
│   └── ouro-hero-retrato.jpg          recorte vertical do cartaz (telemóvel)
├── docs/            especificação (PRODUCT_BRIEF, TECHNICAL_PLAN, USER_FLOW, VISUAL_IDENTITY)
├── CLAUDE.md        instruções do projecto
└── README.md        este ficheiro
```

---

## ✅ Dados confirmados pela empresa

- **WhatsApp de recepção de pedidos:** **923 690 461** → já configurado em `app.js` como `244923690461`. Os pedidos do questionário chegam a este número.
- **Telefone secundário (apenas contacto):** 940 979 348, visível no rodapé.
- **Morada:** Condomínio da Polícia, Luanda, Angola — visível no rodapé e nas páginas legais.

## ⚠️ Antes de publicar

- **Links legais:** `termos.html` e `privacidade.html` existem e estão ligados, mas o texto é **rascunho**. Validar com um jurista em Angola.

### Dados que continuam por confirmar

| Dado | Estado actual | Onde |
|---|---|---|
| Facebook | **Ausente** — o cartaz tem ícone mas nenhum URL foi fornecido | — |
| Preços, quilates, garantias | **Não existem por decisão de âmbito** | — |
| Textos legais definitivos | Rascunho | `termos.html`, `privacidade.html` |

Nada destes dados foi inventado.

---

## Funcionamento do questionário

**2 passos**, uma tela por etapa, com barra de progresso e botão Voltar:

1. **Tipo de artigo** — Barras, Anéis, Correntes, Moedas, Brincos, Outro
2. **Contacto** — Nome, Telefone (validação ligeira: 7 a 15 dígitos) e
   aceitação de termos e consentimento de contacto (obrigatório), numa só tela

Depois do passo 2, o botão «Continuar no WhatsApp» abre o link `wa.me` com a
mensagem já preenchida. O link só é aberto por clique explícito. Sem ecrã de
resumo — o objectivo é o cliente chegar ao WhatsApp com o mínimo de atrito.

### O que o site deliberadamente NÃO faz

- Não pergunta quilates nem pureza (9K/14K/18K/22K/24K).
- Não calcula preço, cotação ou valor de mercado.
- Não processa pagamentos nem cria contas.
- Não recolhe documentos de identificação, dados bancários ou fotografias.
- Não guarda nada em base de dados — não afirma que o pedido foi registado.

---

## Acessibilidade e responsividade

- `lang="pt-AO"`, meta viewport com `viewport-fit=cover`.
- Skip link, foco visível (`:focus-visible` com contorno azul de apoio), `aria-live` nos erros.
- Foco movido para o primeiro controlo em cada mudança de passo.
- `Enter` dentro do formulário avança em vez de submeter a página.
- Sem scroll horizontal verificado a 320, 390, 768, 1000 e 1440 px.
- `prefers-reduced-motion` respeitado.
- Alvos de toque ≥ 52 px nos botões e opções.

---

## Testes executados

Suite automatizada em headless Chrome após a simplificação para 2 passos
(ficheiro em `/tmp`, não faz parte da entrega) — **18 asserções, todas a passar**:

- Contagem «Passo 1 de 2» / «Passo 2 de 2» e progresso correcto.
- Validação de cada passo: opção obrigatória, nome, telefone, termos.
- Link `wa.me` correcto, aberto só por clique, mensagem com artigo/nome/telefone,
  sem quilates nem preços.
- «Voltar» preserva as respostas; botão Voltar escondido no passo 1.
- Reabertura limpa do questionário.

(Todo o fluxo antigo de 7 passos e resumo editável foi removido. Historial de
testes dessa versão: suites de 42+13+15+36+10 asserções anteriores à simplificação.)

---

## Publicar

Qualquer alojamento estático serve (GitHub Pages, Netlify, Cloudflare Pages, FTP):

1. Confirmar o número em `app.js`.
2. Validar os textos legais.
3. Enviar a pasta inteira.

Se houver domínio próprio, acrescentar `<link rel="canonical">` e `og:url` no `<head>` de `index.html`.
