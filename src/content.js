/**
 * ============================================================
 *  NOSSO PEQUENO UNIVERSO — ARQUIVO CENTRAL DE CONTEÚDO
 * ============================================================
 *  Tudo o que aparece no site está aqui. Edite à vontade.
 *
 *  • Textos entre [colchetes] são PLACEHOLDERS: troque pelas
 *    informações reais de vocês.
 *  • Fotos ficam em public/photos/ e são referenciadas aqui como
 *    'photos/nome-do-arquivo.jpg' (sem a palavra "public").
 *  • Quando terminar de personalizar, mude showPlaceholderHints
 *    para false — isso esconde os avisos "Exemplo" do site.
 *  • Os 100 motivos ficam em src/data/reasons.js.
 * ============================================================
 */
import { reasons } from './data/reasons.js'

export const content = {
  /** Mostra pequenos avisos "Exemplo — personalize" nas partes ainda não editadas. */
  showPlaceholderHints: false,

  names: {
    his: 'Pedro',
    hers: 'Ana',
  },

  /**
   * Data e hora em que o relacionamento começou.
   * Formato: 'AAAA-MM-DDTHH:MM:SS'
   * 9 de junho de 2023, às 17h23 — o começo do nosso namoro.
   */
  relationshipStart: '2023-06-09T17:23:00',

  /* ---------------------------------------------- 2. Abertura */
  intro: {
    eyebrow: 'Nosso Pequeno Universo',
    phrase: 'Entre bilhões de estrelas, meu lugar favorito continua sendo ao seu lado.',
    button: 'ENTRAR NO NOSSO UNIVERSO ♡',
    // Aparece pequeno abaixo do botão. Use {dela} e {dele} para os nomes.
    dedication: 'Para {dela}, com amor de {dele}',
  },

  /* ---------------------------------------------- 2B. Retrospectiva em stories */
  stories: {
    // Cada bloco é uma tela. seconds = quanto tempo fica (sem seconds, espera o toque dela).
    // tone = cor de fundo: 'noite', 'violeta', 'rosa', 'lavanda' ou 'vinho'.
    // Para tirar uma tela, apague o bloco. Para mudar a ordem, troque os blocos de lugar.
    slides: [
      {
        kind: 'capa', tone: 'violeta',
        kicker: '{dela}, ela chegou',
        title: 'A nossa retrospectiva',
        text: 'Preparei um resumo da melhor coisa que já aconteceu comigo: nós dois.',
        withMusic: 'Começar com música',
        noMusic: 'Começar sem som',
      },
      {
        kind: 'numeros', tone: 'noite', seconds: 9,
        title: 'Você e eu estamos juntos há',
        text: 'E eu apertaria o repeat em cada um deles.',
      },
      {
        kind: 'ingresso', tone: 'rosa', seconds: 11,
        kicker: '9 de junho de 2023',
        title: 'Eu te vi de longe, de vestido preto',
        text: 'Com a minha miopia, nem tinha certeza se era você. Foi a sua franja e o seu jeitinho tímido que me contaram.',
        ticket: [['Em cartaz', 'Miles Morales'], ['O que eu assisti', 'Você, o filme inteiro']],
      },
      {
        kind: 'foto', tone: 'noite', seconds: 9,
        photo: 'photos/primeira-foto.jpg', alt: 'As nossas mãos juntas em cima da caixa, com a aliança', focus: '40% 50%',
        kicker: 'Eram 17h23',
        title: 'E você disse sim',
        text: 'Uma caixa com cartinhas, desenhos e a aliança. Eu, nervoso demais até para me ajoelhar.',
      },
      {
        kind: 'frase', tone: 'vinho', seconds: 9,
        kicker: 'A frase mais importante de um intervalo',
        title: '“E o meu beijo?”',
        text: 'Você voltou toda tímida, me deu um selinho rapidinho, e eu voltei para a sala o mais feliz do mundo.',
      },
      {
        kind: 'top', tone: 'rosa', seconds: 10,
        kicker: 'O que eu mais amei até aqui',
        title: 'Meu top 5 de você',
        items: [
          { text: 'Você inteirinha' },
          { text: 'O seu jeitinho tímido' },
          { text: 'A sua franja' },
          { text: 'O seu beijo rapidinho no intervalo' },
          { text: 'A sua carinha bicuda' },
        ],
      },
      {
        kind: 'anime', tone: 'violeta', seconds: 11,
        question: 'Se a gente fosse um casal de anime, seria...',
        half: true, // foto deitada: ocupa só a parte de cima
        photo: 'photos/horimiya.jpg', alt: 'Hori e Miyamura abraçados entre flores de cerejeira', focus: '68% 50%',
        kicker: 'Horimiya',
        title: 'Hori e Miyamura',
        text: 'Um amor que começou na escola, onde os dois puderam ser eles por inteiro.',
      },
      {
        kind: 'resumo', tone: 'vinho',
        photo: 'photos/camisas-brancas.jpg', alt: 'Nós dois de camisa branca', focus: '40% 30%',
        facts: [
          ['Música número 1', 'Grão de Areia'],
          ['Lugar', 'Barra Nova'],
          ['Casal de anime', 'Hori e Miyamura'],
        ],
        text: 'Ainda tem muito mais de nós para descobrir.',
        button: 'Explorar o nosso universo',
        again: 'Ver de novo',
      },
    ],
  },

  /* ---------------------------------------------- 3A. Contador */
  counter: {
    eyebrow: 'Nosso tempo juntos',
    title: 'O tempo mais bonito da minha vida',
    phrase: 'Cada segundo ao seu lado é um pedacinho da minha felicidade.',
  },

  /* ---------------------------------------------- 3B. Galeria */
  gallery: {
    eyebrow: 'Nossa galeria',
    title: 'Pedacinhos de nós',
    subtitle: 'Momentos que eu guardaria em todas as galáxias.',
    // wide: true = foto deitada (ocupa mais espaço). focus = parte da foto que aparece no recorte (horizontal vertical).
    photos: [
      { src: 'photos/camisas-brancas.jpg', alt: 'Nós dois de camisa branca, com a cabeça dela no meu ombro', caption: 'Minha foto favorita nossa, no aniversário da mãe Maria.', wide: true, focus: '50% 50%' },
      { src: 'photos/nos-dois.jpg', alt: 'Nós dois de rosto coladinho', caption: 'Meu lugar favorito: do seu ladinho', wide: true, focus: '50% 10%' },
      { src: 'photos/escola.jpg', alt: 'Nós dois de uniforme da escola, um olhando para o outro', caption: 'Nossa última foto na escola, você toda bicuda kakaka', focus: '50% 60%' },
      { src: 'photos/camera-porca.jpg', alt: 'Nós dois sentados de costas, refletidos em um vidro', caption: '“A câmera porca”, mas a lembrança é linda', focus: '50% 90%' },
      { src: 'photos/biquinho.jpg', alt: 'Nós dois deitados fazendo biquinho', caption: 'Coladin coladin fofin', wide: true, focus: '50% 10%' },
      { src: 'photos/sorrisos.jpg', alt: 'Nós dois sorrindo, com o mar ao fundo', caption: 'Prainha, momentos felizes', wide: true, focus: '50% 50%' },
      { src: 'photos/desenho.jpg', alt: 'Desenho de um casal abraçado com corações', caption: 'Nós dois em versão desenho', focus: '50% 50%' },
      { src: 'photos/beijos.jpg', alt: 'Foto bem de perto com marcas de beijo no rosto', caption: 'Marcas de beijo 💋 demorou sair akkakak', focus: '50% 50%' },
      { src: 'photos/rostinhos.jpg', alt: 'Nós dois sorrindo de rosto colado', caption: 'Minha yandere S2', wide: true, focus: '50% 50%' },
      { src: 'photos/juntinhos.jpg', alt: 'Nós dois juntinhos, olhando para a câmera', caption: 'Você tá tão linda nessa foto que parece uma deusa', wide: true, focus: '50% 50%' },
      { src: 'photos/cosplay.jpg', alt: 'Nós dois de cosplay em frente ao espelho', caption: 'Eu e você nesses cosplays ia ficar lindoo', focus: '50% 12%' },
      { src: 'photos/coladinhos.jpg', alt: 'Nós dois com os rostos encostados', caption: 'Eu amo você, e essa foto no shopping é muito bonitinha.', wide: true, focus: '50% 50%' },
    ],
  },

  /* ---------------------------------------------- 3C. Linha do tempo */
  timeline: {
    eyebrow: 'Nossa linha do tempo',
    title: 'A nossa história, estrela por estrela',
    subtitle: 'Cada momento que nos trouxe até aqui.',
    // photo é opcional: use null para não mostrar foto.
    events: [
      {
        date: '09/06/2023',
        title: 'Nosso primeiro encontro',
        description: 'Nosso primeiro encontro sozinhos. Eu te vi de longe, de vestido preto, e com a minha miopia nem tinha certeza se era você — até chegar mais perto e reconhecer a sua franja e esse seu jeitinho tímido. Fomos assistir Miles Morales, e eu passei o filme inteiro parando de olhar para a tela só para olhar para você.',
        photo: null,
      },
      {
        date: '09/06/2023 · 17h23',
        title: 'O pedido',
        description: 'Na entrada do cinema, pedi para uma menina que trabalhava lá guardar uma caixa com cartinhas, desenhos impressos e a aliança. Eu estava tão nervoso que não consegui me ajoelhar — mas pedi do mesmo jeito. E você disse sim.',
        photo: null,
      },
      {
        date: '09/06/2023',
        title: 'Nossa primeira foto de namorados',
        description: 'Sentamos num banco da Praça São Francisco e tiramos a nossa primeira foto de namoro: as nossas mãos, a caixa e a aliança.',
        photo: 'photos/primeira-foto.jpg',
        photoFocus: '50% 60%',
      },
      {
        date: 'Num intervalo da escola',
        title: 'Nosso primeiro beijo',
        description: 'A gente passava os intervalos juntos. Quando o sinal tocou, você se virou para ir embora, e eu perguntei: “E o meu beijo?”. Você voltou toda tímida e me deu um selinho rapidinho. Eu voltei para a sala o mais feliz do mundo.',
        photo: null,
      },
      {
        date: 'Um dia na Barra Nova',
        title: 'Não é o lugar, é você',
        description: 'Era para ser a prainha, mas acabamos na Barra Nova, e o dia começou com uma briga. Eu saí para caminhar, você veio atrás de mim chorando, e eu te abracei e disse: “Amor, não é o lugar que é especial para mim, são as pessoas. No caso, você. Se eu estou com você, qualquer praia é divertida.” Depois a gente pintou um quadro juntos ali na praia, tomou banho de mar e eu tirei uma foto linda sua com o sol atrás.',
        photo: 'photos/barra-nova.jpg',
        photoFocus: '50% 60%',
      },
      {
        date: 'Hoje',
        title: 'O nosso futuro',
        description: 'Tudo o que eu quero é um futuro ao seu lado: construir a nossa vida, trabalhar juntos para ter a nossa casa, os nossos transportes e viajar todo ano. Sei que não é fácil e que vamos precisar abrir mão de muita coisa, mas eu quero muito viver tudo isso com você.',
        photo: null,
      },
    ],
  },

  /* ---------------------------------------------- 4. Carta de amor */
  letter: {
    eyebrow: 'Carta de amor',
    title: 'Uma carta que nasceu do meu coração.',
    hint: 'Toque no envelope para abrir',
    greeting: 'Meu amor,',
    paragraphs: [
      'Às vezes fico pensando em como tive tanta sorte de encontrar alguém como você.',
      'Sei que nem todos os dias são perfeitos, mas existe algo que nunca muda: a minha vontade de continuar ao seu lado.',
      'Você faz parte dos meus melhores pensamentos, dos meus sorrisos e dos meus planos.',
      'Não importa quantas estrelas existam no céu, nenhuma delas consegue representar o quanto você é especial para mim.',
      'Eu escolheria você novamente. Hoje, amanhã e em todas as vidas que existirem.',
    ],
    closing: 'Com todo o meu amor,',
    // A assinatura usa o nome dele automaticamente. Troque se quiser algo diferente.
    signature: '{dele}',
  },

  /* ---------------------------------------------- 5. 100 motivos */
  reasons: {
    eyebrow: '100 motivos',
    title: '100 pequenas estrelas, 100 motivos para te amar.',
    subtitle: 'Toque em uma estrela para descobrir um motivo. As que você acender ficam brilhando.',
    items: reasons, // edite em src/data/reasons.js
  },

  /* ---------------------------------------------- 6. Jardim mágico */
  garden: {
    eyebrow: 'Nosso jardim mágico',
    title: 'Um jardim que floresce só para você',
    subtitle: 'Cada flor guarda um segredo. Toque para descobrir.',
    // kind: 'Elogio' | 'Qualidade' | 'Lembrança' | 'Declaração' (ou o que você quiser)
    flowers: [
      { kind: 'Elogio', message: 'Seu sorriso tem o poder de iluminar até os dias mais nublados.' },
      { kind: 'Qualidade', message: 'A sua gentileza transforma a vida de quem está perto de você.' },
      { kind: 'Lembrança', message: 'Lembra quando eu te vi de longe, de vestido preto, e com a minha miopia nem sabia se era você? Foi só ver a sua franja e esse seu jeitinho tímido que eu tive certeza.' },
      { kind: 'Declaração', message: 'Eu te amo do jeito mais simples e mais profundo que existe.' },
      { kind: 'Elogio', message: 'Você fica linda de um jeito diferente a cada dia — e eu reparo em todos.' },
      { kind: 'Qualidade', message: 'Sua coragem me inspira, mesmo quando você não percebe o quanto é forte.' },
      { kind: 'Lembrança', message: 'Lembra do intervalo em que eu perguntei “e o meu beijo?” e você voltou toda tímida para me dar um selinho? Eu voltei para a sala o mais feliz da escola.' },
      { kind: 'Declaração', message: 'Se eu tivesse que escolher de novo, escolheria você em todas as vezes.' },
      { kind: 'Elogio', message: 'Seus olhos são o meu pedaço favorito do céu.' },
      { kind: 'Qualidade', message: 'Você cuida de tudo e de todos com um amor que não cabe no peito.' },
      { kind: 'Lembrança', message: 'Lembra da Barra Nova? Eu te disse que não é o lugar que é especial, são as pessoas. Continua valendo: com você, qualquer praia vira a melhor praia.' },
      { kind: 'Declaração', message: 'Meu coração encontrou em você o lugar onde quer morar para sempre.' },
    ],
  },

  /* ---------------------------------------------- 7. Mensagens surpresa */
  surprise: {
    eyebrow: 'Mensagens surpresa',
    title: 'Uma surpresa para você.',
    subtitle: 'Abra a caixinha sempre que quiser um carinho.',
    button: 'Abrir a caixinha',
    again: 'Outra surpresa',
    messages: [
      'Só passando para lembrar que você é meu pensamento favorito.',
      'Se eu pudesse escolher novamente, ainda seria você.',
      'Meu lugar favorito é qualquer lugar onde você esteja.',
      'Você é minha coincidência favorita.',
      'Queria que você pudesse enxergar pelos meus olhos o quanto é especial.',
      'Você é a parte mais bonita da minha rotina.',
      'Se hoje estiver difícil, lembre: alguém aqui torce por você em cada detalhe.',
      'Tenho saudade de você até quando você está no cômodo ao lado.',
      'Você é a melhor coisa que já aconteceu comigo.',
      'Prometo continuar te escolhendo, inclusive nos dias nublados.',
      'Se o amor tivesse endereço, seria o seu abraço.',
      'Seu sorriso devia ser patrimônio da humanidade.',
      'Você merece todo o carinho do mundo — e eu quero ser parte dele.',
      'Obrigado por existir e por dividir a sua vida comigo.',
      'Ainda bem que o universo conspirou para a gente se encontrar.',
      'Pare um segundo e respire: você é muito amada.',
      'Nenhuma estrela brilha como os seus olhos quando você está feliz.',
      'Eu gosto de você de um jeito que nem cabe em palavras.',
      'Você é o meu “para sempre” favorito.',
      'Ao seu lado, até a espera vira um momento bom.',
      'Este é um lembrete oficial: você é incrível.',
      'Se eu pudesse, te daria a lua. Por enquanto, fica com o meu coração inteiro.',
      'Você deixa o mundo mais bonito só por estar nele.',
      'Cada vez que penso em você, eu sorrio. Inclusive agora.',
      'Você é casa, abrigo e aventura ao mesmo tempo.',
      'Meu coração ainda acelera quando você chega.',
      'Que sorte a minha poder te amar.',
      'Tem um pedaço de mim que só existe quando estou com você.',
      'Você não precisa ser perfeita. Você já é o meu amor.',
      'Com você, eu aprendi que o amor mora nos detalhes.',
      'Hoje e sempre: eu escolho você.',
      'Um beijo guardado aqui, esperando por você.',
      'Só passando para perguntar: e o meu beijo?',
      'Não é o lugar que é especial, são as pessoas. No caso, você.',
      'Com você, qualquer praia vira a melhor praia.',
    ],
  },

  /* ---------------------------------------------- 7B. Referências pop */
  pop: {
    eyebrow: 'Multiverso de nós dois',
    title: 'E se a gente fosse...',
    subtitle: 'Toque para descobrir quem a gente seria em outros universos.',
    button: 'Revelar',
    again: 'Ver de novo',
    // Frases do suspense, uma depois da outra, antes de revelar.
    suspense: ['Consultando as estrelas...', 'Procurando em todos os universos...', 'Achei!'],
    // photo: 'photos/arquivo.jpg' ou null. Com null aparece a cena desenhada em scene:
    // 'cometa', 'costura', 'fogos' ou 'chama' (sem scene, mostra um painel estilo mangá).
    // Para criar outra pergunta, copie um bloco { ... } e mude os textos.
    items: [
      {
        question: 'Que casal seríamos em anime?',
        work: 'Horimiya',
        answer: 'Hori e Miyamura',
        caption: 'Na escola, cada um escondia um pedaço de si. Foi no amor um do outro que Hori e Miyamura puderam ser eles por inteiro.',
        photo: 'photos/horimiya.jpg',
        alt: 'Hori e Miyamura abraçados e sorrindo entre flores de cerejeira',
        focus: '70% 50%',
      },
      {
        question: 'E numa aventura de fantasia?',
        work: 'Frieren',
        answer: 'Fern e Stark',
        caption: 'Ele todo sem jeito, ela fingindo que não liga. No meio de uma longa viagem, Fern e Stark viraram o lugar seguro um do outro.',
        photo: 'photos/frieren.jpg',
        alt: 'Fern e Stark juntos em uma feira, no anime Frieren',
        focus: '65% 50%',
      },
      {
        question: 'E se a gente trocasse de corpo?',
        work: 'Your Name',
        answer: 'Mitsuha e Taki',
        caption: 'Separados pela distância e pelo tempo, Mitsuha e Taki nunca deixaram de se procurar. Quem é destinado sempre se encontra.',
        photo: 'photos/your-name.jpg',
        alt: 'Mitsuha e Taki sentados de costas um para o outro, acima das nuvens',
        focus: '80% 50%',
      },
      {
        question: 'E se o cosplay unisse a gente?',
        work: 'My Dress-Up Darling',
        answer: 'Marin e Gojo',
        caption: 'Ela viu beleza naquilo que ele tinha vergonha de mostrar. Entre tecidos e cosplays, Gojo foi costurando a Marin no coração.',
        photo: 'photos/marin-e-gojo.jpg',
        alt: 'Gojo todo vermelho de vergonha e Marin rindo ao lado dele',
        focus: '45% 50%',
      },
      {
        question: 'E se o amor fosse uma guerra?',
        work: 'Kaguya-sama: Love is War',
        answer: 'Kaguya e Shirogane',
        caption: 'Dois gênios que fizeram de tudo para não se declarar primeiro, até entender que, no amor, se render também é vencer.',
        photo: 'photos/kaguya.jpg',
        alt: 'Kaguya e Shirogane de costas um para o outro, na frente de um coração',
        focus: '50% 30%',
      },
      {
        question: 'E num filme do Studio Ghibli?',
        work: 'O Castelo Animado',
        answer: 'Sophie e Howl',
        caption: 'Sophie amou o Howl até nos dias de tempestade e cuidou do coração dele. O castelo só virou lar quando ela chegou.',
        photo: 'photos/castelo-animado.jpg',
        alt: 'Sophie e Howl com os rostos bem pertinho',
        focus: '50% 42%',
      },
      {
        question: 'E num clássico do teatro?',
        work: 'Romeu e Julieta',
        answer: 'Julieta e Romeu',
        caption: 'Bastou um olhar para os dois esquecerem o resto do mundo. Nem o ódio das famílias conseguiu apagar esse amor.',
        photo: 'photos/romeu-e-julieta.jpg',
        alt: 'Romeu e Julieta se beijando na sacada, pintura de Frank Dicksee, 1884',
        focus: '50% 20%',
      },
      {
        question: 'E num romance de época?',
        work: 'Orgulho e Preconceito',
        answer: 'Elizabeth e Mr. Darcy',
        caption: 'Ele venceu o orgulho, ela venceu o preconceito, e os dois descobriram que o amor estava ali o tempo todo.',
        photo: 'photos/orgulho-e-preconceito.jpg',
        alt: 'Mr. Darcy se declarando para Elizabeth, ilustração de C. E. Brock',
        focus: '50% 10%',
      },
    ],
  },

  /* ---------------------------------------------- 8. Final */
  finale: {
    eyebrow: 'Até em outras vidas',
    lines: [
      'Se existissem mil universos, mil vidas e mil oportunidades...',
      'Eu ainda procuraria você em todos eles.',
      'Porque, entre todas as possibilidades que o universo poderia me oferecer, minha favorita sempre será você.',
    ],
    closing: 'Eu te amo. Hoje, amanhã e em todas as estrelas que existirem. ❤️',
    button: 'Voltar ao nosso universo',
  },

  /* ---------------------------------------------- 9. Música */
  music: {
    // Coloque seu arquivo em public/music/ e troque o caminho abaixo (mp3, m4a, ogg ou wav).
    // A trilha de exemplo é original, gerada pelo script scripts/generate-placeholders.mjs.
    // Nossa música: coloque o arquivo em public/music/ com exatamente este nome.
    src: 'music/grao-de-areia.mp3',
    title: 'Grão de Areia · Rubel',
    defaultVolume: 0.6,
    // true = a música começa quando ela tocar em "Entrar no nosso universo".
    // O navegador só permite som após um toque, então nunca toca sozinha ao abrir o site.
    startOnEnter: false,
  },
}

/** Substitui {dela} e {dele} pelos nomes configurados. */
export function fillNames(text = '') {
  return text.replaceAll('{dela}', content.names.hers).replaceAll('{dele}', content.names.his)
}
