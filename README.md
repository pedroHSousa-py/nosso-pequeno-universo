# Nosso Pequeno Universo ❤️🌙

Um presente digital: um pequeno universo construído para uma pessoa só.
Feito com **React + Vite + Framer Motion**, sem backend, sem serviços pagos e sem enviar nada para terceiros.

---

## Sumário

1. [Como executar](#1-como-executar)
2. [Estrutura dos arquivos](#2-estrutura-dos-arquivos)
3. [Checklist de personalização](#3-checklist-de-personalização)
4. [Nomes e data do relacionamento](#4-nomes-e-data-do-relacionamento)
5. [Fotografias](#5-fotografias)
6. [Linha do tempo](#6-linha-do-tempo)
7. [Carta de amor](#7-carta-de-amor)
8. [100 motivos, flores e mensagens surpresa](#8-100-motivos-flores-e-mensagens-surpresa)
9. [Música](#9-música)
10. [Armazenamento local (importante)](#10-armazenamento-local-importante)
11. [Publicar gratuitamente na internet](#11-publicar-gratuitamente-na-internet)
12. [Acessibilidade, desempenho e privacidade](#12-acessibilidade-desempenho-e-privacidade)

---

## 1. Como executar

Pré-requisito: [Node.js](https://nodejs.org) 20 ou mais recente.

```bash
npm install        # instala as dependências (só na primeira vez)
npm run dev        # abre em http://localhost:5173
```

Para ver no **celular** enquanto edita: com o celular na mesma rede Wi-Fi, abra o endereço
“Network” que aparece no terminal (ex.: `http://192.168.0.10:5173`).

Outros comandos:

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão final na pasta `dist/` (é ela que você publica) |
| `npm run preview` | Abre a versão final localmente para conferir |
| `npm run placeholders` | Recria as fotos e a música de exemplo |

---

## 2. Estrutura dos arquivos

```
nosso-pequeno-universo/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── photos/            ← coloque aqui as fotos de vocês
│   │   └── exemplo-1.svg … exemplo-8.svg   (placeholders — pode apagar depois)
│   └── music/             ← coloque aqui a música
│       └── musica-exemplo.wav             (trilha original de exemplo)
├── scripts/
│   └── generate-placeholders.mjs          (gera as fotos/música de exemplo)
└── src/
    ├── content.js         ← ★ TODO o conteúdo do site (textos, nomes, data, fotos…)
    ├── data/
    │   └── reasons.js     ← ★ os 100 motivos
    ├── App.jsx            (fluxo: abertura → universo; ordem das seções)
    ├── main.jsx           (ponto de entrada + fontes)
    ├── styles/global.css  (cores, tipografia, botões, fundo)
    ├── hooks/             (música, armazenamento local, seção ativa…)
    ├── utils/             (datas, sorteio sem repetição, caminhos)
    └── components/
        ├── Starfield.jsx      céu estrelado em canvas + efeito de “atravessar a galáxia”
        ├── Intro.jsx          a porta do nosso universo (abertura)
        ├── Moon.jsx           lua luminosa feita em CSS
        ├── Nav.jsx            menu discreto + trilha de estrelas (desktop)
        ├── Counter.jsx        nosso tempo juntos (contador em tempo real)
        ├── Gallery.jsx        galeria polaroid
        ├── Lightbox.jsx       foto ampliada (setas, teclado, deslizar)
        ├── Timeline.jsx       linha do tempo
        ├── LoveLetter.jsx     envelope + carta animada
        ├── Reasons.jsx        céu com 100 estrelas / 100 motivos
        ├── Garden.jsx         jardim mágico + vagalumes
        ├── Flower.jsx         flor luminosa interativa (SVG)
        ├── Surprise.jsx       caixinha de mensagens surpresa
        ├── Finale.jsx         até em outras vidas
        ├── FloatingHearts.jsx corações subindo
        ├── MusicPlayer.jsx    player discreto
        └── Section.jsx        estrutura comum das seções
```

Cada componente tem seu próprio arquivo `.css` ao lado.

---

## 3. Checklist de personalização

Tudo o que está entre **[colchetes]** é placeholder. Antes de entregar o presente:

- [ ] Nomes (`names`) em `src/content.js`
- [ ] Data de início (`relationshipStart`)
- [ ] Fotos em `public/photos/` + lista em `gallery.photos`
- [ ] Datas e textos da linha do tempo (`timeline.events`)
- [ ] As 3 flores de “Lembrança” (`garden.flowers`)
- [ ] Revisar a carta, os 100 motivos e as mensagens surpresa (deixe com a cara de vocês!)
- [ ] Trocar a música (`music.src`)
- [ ] Mudar `showPlaceholderHints` para `false` — isso esconde todos os avisos “Exemplo — personalize” do site

> As mensagens de exemplo foram escritas para soar naturais, mas são genéricas.
> Nada substitui detalhes reais: um apelido, uma piada interna, um lugar de vocês.

---

## 4. Nomes e data do relacionamento

Em `src/content.js`:

```js
names: {
  his: 'Rafael',
  hers: 'Ana',
},

relationshipStart: '2019-06-12T20:30:00',
```

- Formato da data: `AAAA-MM-DDTHH:MM:SS` (ano-mês-dia, a letra **T**, hora:minuto:segundo).
- Se não lembrar a hora, use `T00:00:00`.
- O contador calcula anos, meses e dias **de calendário de verdade** (respeita meses de 28–31 dias e anos bissextos) e mostra também o total de dias.
- Enquanto a data for a de exemplo (`2020-01-01T00:00:00`), aparece um aviso no site.

Os nomes aparecem na dedicatória da abertura, na assinatura da carta e nas duas estrelas do final.
Na dedicatória e na assinatura você pode usar `{dela}` e `{dele}` dentro do texto.

---

## 5. Fotografias

1. Copie as fotos para `public/photos/` (ex.: `public/photos/praia.jpg`).
2. Em `src/content.js`, edite `gallery.photos`:

```js
photos: [
  { src: 'photos/praia.jpg', alt: 'Nós dois na praia ao pôr do sol', caption: 'Nosso primeiro pôr do sol juntos' },
  { src: 'photos/jantar.jpg', alt: 'Jantar de aniversário', caption: 'Aquele jantar que durou horas' },
],
```

- `src`: caminho **sem** a palavra `public` (`photos/…`).
- `alt`: descrição da foto para leitores de tela (acessibilidade).
- `caption`: a legenda que aparece embaixo da polaroid.
- Remova `isPlaceholder: true` das suas fotos (ele mostra o selo “Foto de exemplo”).
- Pode ter quantas fotos quiser. Depois, apague os arquivos `exemplo-*.svg`.

**Dicas para carregar rápido no celular**

- Use JPG ou WebP com no máximo **1600 px** no lado maior e menos de ~400 KB cada.
  Ferramentas gratuitas: [Squoosh](https://squoosh.app) (roda no navegador, não envia a foto para servidor).
- Evite espaços e acentos nos nomes dos arquivos (`primeira-viagem.jpg` ✓, `Primeira Viagem.JPG` ✗).
- As fotos já usam *lazy loading*: só carregam quando chegam perto da tela.
- Fotos verticais (4:5) ficam perfeitas nas polaroids; horizontais também funcionam (são recortadas ao centro).

---

## 6. Linha do tempo

Em `timeline.events`:

```js
{ date: '12/06/2019', title: 'Quando nos conhecemos', description: 'Foi na festa da…', photo: 'photos/conhecemos.jpg' },
{ date: '20/06/2019', title: 'Nosso primeiro encontro', description: '…', photo: null },
```

- `date` é texto livre: pode ser `12/06/2019`, `Junho de 2019` ou `Um sábado chuvoso`.
- `photo` é opcional — use `null` para não mostrar foto.
- Adicione, remova ou reordene eventos à vontade. Remova `isPlaceholder: true` quando escrever os seus.

---

## 7. Carta de amor

Em `letter`, cada item de `paragraphs` é um parágrafo:

```js
letter: {
  greeting: 'Meu amor,',
  paragraphs: [ 'Primeiro parágrafo…', 'Segundo parágrafo…' ],
  closing: 'Com todo o meu amor,',
  signature: '{dele}',
}
```

**Editar direto pelo navegador (opcional):** abra o site com `?editar` no fim do endereço
(ex.: `http://localhost:5173/?editar`). Ao abrir a carta, aparece o botão **“Editar carta”**.
O texto fica salvo **só naquele navegador/aparelho** (veja a seção 10). Para o texto valer
em todos os aparelhos, escreva-o no `content.js`. O botão não aparece para ela sem o `?editar`.

---

### Retrospectiva em stories

Depois da abertura, o site mostra uma retrospectiva em tela cheia. Toque na direita para avançar, na esquerda para voltar e segure para pausar (no teclado: setas e espaço). No fim, ela abre o site completo. Para rever, use o menu → "Ver a retrospectiva".

As telas ficam em `stories.slides`, em `src/content.js`: apague um bloco para tirar a tela, mude a ordem dos blocos ou ajuste `seconds` para ela durar mais ou menos. A seção "E se a gente fosse..." fica em `pop.items`.

## 8. 100 motivos, flores e mensagens surpresa

| O quê | Onde | Observações |
| --- | --- | --- |
| 100 motivos | `src/data/reasons.js` | Um texto por linha. O céu se adapta à quantidade; o ideal é 100. |
| Flores do jardim | `garden.flowers` em `content.js` | `kind` é o rótulo (Elogio, Qualidade, Lembrança, Declaração…). 12 flores ficam perfeitas; mais também funcionam. |
| Mensagens surpresa | `surprise.messages` em `content.js` | O sorteio não repete mensagem até passar por todas, e nunca repete a mesma em seguida. |
| Texto final | `finale` em `content.js` | `lines` são as frases que aparecem uma a uma; `closing` é a frase final. |
| Abertura | `intro` em `content.js` | Frase, texto do botão e dedicatória. |

As estrelas acesas e as flores já abertas ficam salvas no aparelho dela, então ela pode voltar
outro dia e continuar de onde parou. Há um link “Apagar as estrelas e recomeçar” embaixo do céu.

---

## 9. Música

1. Coloque o arquivo em `public/music/` (MP3 é o formato mais compatível — inclusive iPhone).
2. Em `content.js`:

```js
music: {
  src: 'music/nossa-musica.mp3',
  title: 'Nome da música',
  defaultVolume: 0.6,
  startOnEnter: false,
},
```

- A música **nunca toca sozinha** ao abrir o site — os navegadores bloqueiam isso, e é mais elegante assim.
  Ela começa quando a pessoa toca no ▶ do player.
- `startOnEnter: true` faz a música começar junto com o toque em “Entrar no nosso universo”
  (conta como toque dela, então o navegador permite).
- A música continua tocando enquanto ela navega pelas seções (o site é uma página só).
- O volume escolhido fica salvo no aparelho.
- **iPhone/iPad:** o iOS não deixa sites mudarem o volume; lá o botão de volume vira “silenciar/ativar som”
  e o volume é controlado pelos botões do aparelho.
- **Direitos autorais:** use uma música que você tenha direito de usar (ex.: trilhas com licença livre
  como as do [Free Music Archive](https://freemusicarchive.org) ou da biblioteca de áudio do YouTube).
  Se o site for público, evite subir músicas comerciais protegidas.
  A trilha de exemplo é original, gerada pelo script `scripts/generate-placeholders.mjs`.

---

## 10. Armazenamento local (importante)

O site é **estático** (não tem servidor nem banco de dados). Algumas coisas ficam salvas no
**localStorage** do navegador:

- estrelas acesas nos 100 motivos;
- flores já desabrochadas;
- volume / silenciado do player;
- a carta editada pelo modo `?editar`.

Isso significa que:

- ⚠️ **cada navegador e cada aparelho guarda os seus próprios dados.** O que ela acender no
  celular não aparece no computador, e o que você editar no seu navegador **não** aparece no dela;
- nada é sincronizado automaticamente entre aparelhos;
- limpar os dados do navegador ou usar aba anônima apaga esse progresso.

O conteúdo “oficial” (que todos veem) é sempre o que está em `src/content.js` e `src/data/reasons.js`.

---

## 11. Publicar gratuitamente na internet

Primeiro gere a versão final:

```bash
npm run build
```

Isso cria a pasta **`dist/`** — é ela que vai para a internet. O projeto já está configurado
com caminhos relativos, então funciona em qualquer endereço, inclusive subpastas.

### Opção A — Netlify Drop (a mais fácil, sem conta de programador)

1. Acesse <https://app.netlify.com/drop>.
2. Arraste a pasta `dist/` para a página.
3. Pronto: você recebe um link (ex.: `https://nome-aleatorio.netlify.app`). Crie uma conta
   gratuita para manter o site no ar e escolher um nome mais bonito.

### Opção B — Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em <https://vercel.com>, “Add New → Project”, escolha o repositório.
3. A Vercel detecta Vite automaticamente (build: `npm run build`, pasta: `dist`). Clique em Deploy.

### Opção C — GitHub Pages

1. Suba o projeto para um repositório no GitHub.
2. Rode `npm run build` e publique o conteúdo de `dist/` na branch `gh-pages`
   (por exemplo com `npx gh-pages -d dist`).
3. No GitHub: Settings → Pages → Branch `gh-pages`. O site fica em
   `https://seu-usuario.github.io/nome-do-repositorio/`.

### Opção D — Cloudflare Pages

Em <https://pages.cloudflare.com>, conecte o repositório (build `npm run build`, saída `dist`)
ou envie a pasta `dist/` diretamente.

### Sobre privacidade ao publicar

- Quem tiver o link consegue abrir o site — incluindo as fotos. Compartilhe o link só com ela.
- O site já pede para não ser indexado por buscadores (`noindex`), mas isso não é uma senha.
- Se preferir um link mais difícil de adivinhar, use um nome aleatório no serviço de hospedagem.

---

## 12. Acessibilidade, desempenho e privacidade

- **Movimento reduzido:** se o aparelho estiver com “Reduzir movimento” ativado, o site troca as
  animações por transições suaves de opacidade, o céu fica parado e os corações não sobem.
- **Leitores de tela:** botões com rótulos, foco visível, navegação por teclado
  (Tab, Enter, Esc para fechar, setas na galeria), link “Pular para o conteúdo”.
- **Contraste:** textos claros sobre fundo escuro, e texto escuro sobre o papel da carta.
- **Desempenho:** o céu é desenhado em um único `<canvas>` (pausa quando a aba fica em segundo
  plano), fotos com *lazy loading*, fontes servidas pelo próprio site.
- **Privacidade:** nenhuma chamada a serviços externos — sem Google Fonts, sem analytics, sem CDN.
  As fontes vêm do pacote `@fontsource` e são empacotadas junto com o site.

---

Feito com carinho, estrela por estrela. ✦
