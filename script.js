// DADOS DAS FAIXAS DO ÁLBUM
const tracks = {
  1: {
    title: "Love is how you lose",
    number: "FAIXA 01",
    image: "images/01. love is how you lose.jpg",
    spotifyId: "009UC8JHi0aTXYbJUlrcE9",
    moodTag: "Melancólico & Entregue",
    moodDesc: "Você sente as emoções em sua forma mais crua. Sabe que amar envolve vulnerabilidade e riscos, mas prefere a intensidade do sentimento à frieza da indiferença.",
    whyMatch: "Suas escolhas refletem uma disposição para se entregar por inteiro, mesmo quando o resultado é incerto. Por isso, Love is how you lose ressoa com seu coração sincero e nostálgico.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/009UC8JHi0aTXYbJUlrcE9?si=88845ef45fb1421b",
      apple: "https://music.apple.com/br/song/love-is-how-you-lose/6783997603",
      youtube: "https://www.youtube.com/watch?v=8kKktPu9lIY"
    }
  },
  2: {
    title: "Shiny Stockings",
    number: "FAIXA 02",
    image: "images/02. shiny stockings.jpg",
    spotifyId: "0LU2KZSzTgEkkzhALpDDnl",
    moodTag: "Elegante & Retrô",
    moodDesc: "Um charme sutil e uma aura vintage acompanham seus passos. Você aprecia os detalhes estéticos da vida e encontra beleza no clássico e no ritmo refinado.",
    whyMatch: "Você busca um estilo envolvente e suave para o seu dia. Shiny Stockings traz o balanço perfeito entre a elegância noturna e a tranquilidade poética.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/0LU2KZSzTgEkkzhALpDDnl?si=5a7fa4135e7243d9",
      apple: "https://music.apple.com/br/song/shiny-stockings/6783997604",
      youtube: "https://www.youtube.com/watch?v=FxWDFGBQxME"
    }
  },
  3: {
    title: "Call me when you can (feat. dodie)",
    number: "FAIXA 03",
    image: "images/03. call me when you can.jpg",
    spotifyId: "4dgJWXBgsiokxe4YuoHF8b",
    moodTag: "Afetuoso & Acolhedor",
    moodDesc: "Sua vibe é de reconexão e carinho quieto. Você valoriza conversas intimistas no fim da tarde, um café morno e a certeza de ter com quem contar.",
    whyMatch: "Suas escolhas mostram busca por conforto e laços sinceros. A atmosfera de Call Me When You Can transmite exatamente essa sensação de um abraço em forma de canção.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/4dgJWXBgsiokxe4YuoHF8b?si=7847a0b124a44a4c",
      apple: "https://music.apple.com/br/song/call-when-you-can-feat-dodie/6783997605",
      youtube: "https://www.youtube.com/watch?v=Z3Qa_nDrYdY"
    }
  },
  4: {
    title: "Rainy Miami",
    number: "FAIXA 04",
    image: "images/04. rainy miami.jpg",
    spotifyId: "3EMiCqmR03XT4hvVevfxTl",
    moodTag: "Contemplativo & Chuvoso",
    moodDesc: "Há um charme sereno nos dias de chuva ou em momentos de introspecção. Você se sente bem observando as gotas na janela enquanto deixa os pensamentos fluírem.",
    whyMatch: "Você possui preferência por ambientes calmos e reflexivos. Rainy Miami traduz o contraste perfeito entre o calor de um sentimento e a calma da chuva.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/3EMiCqmR03XT4hvVevfxTl?si=91f324e30e254e61",
      apple: "https://music.apple.com/br/song/rainy-miami/6783997606",
      youtube: "https://www.youtube.com/watch?v=QZdlKo86fME"
    }
  },
  5: {
    title: "Not for a lacking of trying",
    number: "FAIXA 05",
    image: "images/05. not a lacking of trying.jpg",
    spotifyId: "4kyXhOr6G0UAvsXh9DHE2W",
    moodTag: "Resiliente & Superação",
    moodDesc: "Você deu o seu melhor e sabe disso. Há uma paz profunda em reconhecer seu próprio esforço, mesmo quando os caminhos tomam direções inesperadas.",
    whyMatch: "Suas respostas indicam determinação misturada com maturidade emocional. Esta faixa é um hino discreto sobre persistência e honestidade consigo mesmo.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/4kyXhOr6G0UAvsXh9DHE2W?si=20432b69104241c4",
      apple: "https://music.apple.com/br/song/not-for-a-lack-of-trying/6783997759",
      youtube: " https://www.youtube.com/watch?v=_-Fxu2Il23E"
    }
  },
  6: {
    title: "Macramé (feat. Mei Semones)",
    number: "FAIXA 06",
    image: "images/06. macrame.jpg",
    spotifyId: "6ftVJbLDoU4w30thNMxzeU",
    moodTag: "Texturizado & Detalhista",
    moodDesc: "Você enxerga a vida como uma linda arte que é construída de experiências tecidas à mão. É alguém que aprecia a arte dos pequenos gestos e da delicadeza.",
    whyMatch: "A harmonia perfeita de 'Macramé' conecta-se com sua sensibilidade estética e apreço por arranjos minuciosos e cheios de alma.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/6ftVJbLDoU4w30thNMxzeU?si=e320de9ada4545a6",
      apple: "https://music.apple.com/br/song/macram%C3%A9-feat-mei-semones/6783997764",
      youtube: "https://www.youtube.com/watch?v=mFHUU-CgmQU"
    }
  },
  7: {
    title: "Clementine",
    number: "FAIXA 07",
    image: "images/07. clementine.jpg",
    spotifyId: "00kq7stXdGgTBoXxX2w8qz",
    moodTag: "Desejo e Despedida ",
    moodDesc: "Você reflete sobre  o lado mais sincero e vulnerável das relações humanas.",
    whyMatch: " Essa canção  ressoa com você pela intensidade dos seus sentimentos e conflitos emocionais diante das despedidas inevitáveis",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/00kq7stXdGgTBoXxX2w8qz?si=1e15a6c023b04660",
      apple: "https://music.apple.com/br/song/clementine/6783997767",
      youtube: "https://www.youtube.com/watch?v=kCQueOawWOs"
    }
  },
  8: {
    title: "Too close for running",
    number: "FAIXA 08",
    image: "images/08. too close for running.jpg",
    spotifyId: "6VU5yjmSUC3uarb3vgpins",
    moodTag: "Corajoso & Presente",
    moodDesc: "Você decidiu parar de fugir do que sente ou de onde está. Está pronto para encarar o momento presente com intensidade e clareza.",
    whyMatch: "Suas escolhas revelam um momento de virada e presença total. Essa canção reflete a maturidade de quem decide viver tudo por inteiro.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/6VU5yjmSUC3uarb3vgpins?si=2c9e0c2643a04ee8",
      apple: "https://music.apple.com/br/song/too-close-for-running/6783997768",
      youtube: "https://www.youtube.com/watch?v=dq1zRcPPnEk"
    }
  },
  9: {
       title: "Tandem Bike",
    number: "FAIXA 09",
    image: "images/09. tandem bike.jpg",
    spotifyId: "6NUrORpYDdSFLYk96VrQlr",
    moodTag: "Lúdico & Companheiro",
    moodDesc: "Compartilhar a jornada torna tudo mais leve. Você está em um momento de sinergia, querendo pedalar ao lado de quem divide o mesmo ritmo que você.",
    whyMatch: "Suas escolhas destacam o valor da parceria e do trabalho em equipe descontraído. Essaa canção traz a brisa boa de caminhar junto.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/6NUrORpYDdSFLYk96VrQlr?si=0d4db85c0b0f4cd7",
      apple: "https://music.apple.com/br/song/tandem-bike/6783997769",
      youtube: "https://www.youtube.com/watch?v=U7PvB0Bct50"
    }
  },
  10: {
    title: "Wonderful thing",
    number: "FAIXA 10",
    image: "images/10. wonderful thing.jpg",
    spotifyId: "4b2S9iAUdXgpoYE4eGcwIB",
    moodTag: "Grato & Luminescente",
    moodDesc: "Existe um sentimento de maravilhamento no ar. Você consegue perceber o quão extraordinário o cotidiano pode ser quando olhado com atenção.",
    whyMatch: "Sua vibe é otimista e sensível à beleza da vida. Essa canção conecta-se perfeitamente com esse olhar de apreciação e deslumbramento.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/4b2S9iAUdXgpoYE4eGcwIB?si=cf79ae245f054bb4",
      apple: "https://music.apple.com/br/song/wonderful-thing/6783997771",
      youtube: "https://www.youtube.com/watch?v=0_nllPJGCsE"
    }
  },
  11: {
    title: "I told my mom about you",
    number: "FAIXA 11",
    image: "images/11. i told my mom about you.jpg",
    spotifyId: "1qC4UYAR90lITawNhhzbp4",
    moodTag: "Significativo & Sincero",
    moodDesc: "Quando algo ou alguém realmente importa e ganha espaço na sua vida de forma honesta, sem jogos ou disfarces.",
    whyMatch: "Suas escolhas apontam para conexões profundas e sem medo de transbordar. Esta faixa é a definição de afeto genuíno e transparência.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/1qC4UYAR90lITawNhhzbp4?si=7013f451ebc84b36",
      apple: "https://music.apple.com/br/song/i-told-my-mom-about-you/6783997772",
      youtube: "https://www.youtube.com/watch?v=8QpFnatc5e8"
    }
  },
  12: {
    title: "Broken guitar",
    number: "FAIXA 12",
    image: "images/12. broken guitar.jpg",
    spotifyId: "0mLV59VBQfvalvE5GkDdNn",
    moodTag: "Poético & Imperfeito",
    moodDesc: "Há arte nas marcas e nas cordas desafinadas da vida. Você aceita a beleza das coisas imperfeitas e sabe transformar velhas histórias em algo novo.",
    whyMatch: "Você demonstrou grande profundidade e aceitação das nuances da vida. Essa canção conversa direto com sua alma autêntica e artística.",
    links: {
      spotify: "https://open.spotify.com/intl-pt/track/0mLV59VBQfvalvE5GkDdNn?si=4ae225dc16044b8c",
      apple: "https://music.apple.com/br/song/broken-guitar/6783997775",
      youtube: "https://www.youtube.com/watch?v=YlIysO-SecM"
    }
  }
};

// AS 12 PERGUNTAS DO QUIZ
const questions = [
  {
    tagline: "MANHÃ & AMBIENTE",
    text: "Como você prefere começar o seu dia hoje?",
    options: [
      { text: "Olhando o céu calmo pela janela com uma xícara de chá", track: 4 },
      { text: "Com uma playlist suave e passos leves pelo quarto", track: 2 },
      { text: "Mandando uma mensagem para quem eu gosto logo cedo", track: 11 },
      { text: "Planejando um passeio ao ar livre com companhia", track: 9 }
    ]
  },
  {
    tagline: "SENTIMENTO PREDOMINANTE",
    text: "Se o seu coração tivesse uma cor hoje, qual seria?",
    options: [
      { text: "Um tom pastel acolhedor e seguro", track: 3 },
      { text: "Um azul profundo e cheio de reflexões", track: 1 },
      { text: "Um dourado quente como o fim da tarde", track: 10 },
      { text: "Um tom terroso e poético, cheio de textura", track: 6 }
    ]
  },
  {
    tagline: "RELAÇÕES & CONEXÕES",
    text: "O que você mais valoriza em uma conversa no momento?",
    options: [
      { text: "A honestidade de falar sobre o que realmente importa", track: 11 },
      { text: "O riso solto e a sensação de parceria fluida", track: 9 },
      { text: "A capacidade de ficar em silêncio sem constrangimento", track: 3 },
      { text: "Poder compartilhar dores e aprendizados sem julgamentos", track: 12 }
    ]
  },
  {
    tagline: "ESTÉTICA & VIBE",
    text: "Qual imagem do Pinterest melhor define seu mood visual?",
    options: [
      { text: "Luz do sol trespassando cortinas de linho e laranjas na mesa", track: 7 },
      { text: "Paredes com quadros vintage, discos de vinil e sapatos elegantes", track: 2 },
      { text: "Fios de tricô, texturas manuais e xícaras de cerâmica", track: 6 },
      { text: "Uma guitarra encostada na parede sob a luz do luar", track: 12 }
    ]
  },
  {
    tagline: "REAÇÃO AO DESAFIO",
    text: "Quando as coisas não saem como planejado, você...",
    options: [
      { text: "Respira fundo e reconhece que deu o seu melhor", track: 5 },
      { text: "Enfrenta de frente, sem tentar fugir da situação", track: 8 },
      { text: "Procura acolhimento em quem você ama", track: 3 },
      { text: "Transforma a frustração em algo criativo ou reflexivo", track: 12 }
    ]
  },
  {
    tagline: "PAISAGEM IDEAL",
    text: "Para onde você gostaria de ir agora se pudesse?",
    options: [
      { text: "Uma cidade costeira sob uma garoa suave e nostálgica", track: 4 },
      { text: "Um parque ensolarado para andar de bicicleta acompanhado", track: 9 },
      { text: "Um café acolhedor no centro para observar as pessoas", track: 7 },
      { text: "Um lugar novo onde eu possa me reconectar comigo mesmo", track: 8 }
    ]
  },
  {
    tagline: "VULNERABILIDADE",
    text: "Como você lida com a ideia de se apaixonar?",
    options: [
      { text: "Aceito os riscos, sabendo que sentir é o mais importante", track: 1 },
      { text: "Com empolgação pura, querendo contar para todo mundo", track: 11 },
      { text: "De forma suave, deixando a amizade guiar o caminho", track: 3 },
      { text: "Com um pé no chão, mas sem fechar as portas", track: 5 }
    ]
  },
  {
    tagline: "RITMO DO DIA",
    text: "Qual é a sua velocidade mental hoje?",
    options: [
      { text: "Contemplativa: saboreando cada segundo sem pressa", track: 10 },
      { text: "Focada: pronta para resolver o que precisa ser feito", track: 8 },
      { text: "Criativa: cheia de ideias e sensível aos detalhes", track: 6 },
      { text: "Nostálgica: lembrando de momentos especiais do passado", track: 2 }
    ]
  },
  {
    tagline: "PEQUENAS ALEGRIAS",
    text: "O que te traria um sorriso instantâneo hoje?",
    options: [
      { text: "Encontrar uma música perfeita para o meu momento", track: 10 },
      { text: "Uma ligação inesperada de quem eu sinto falta", track: 3 },
      { text: "Saber que meu esforço valeu a pena", track: 5 },
      { text: "O cheiro de chuva caindo no asfalto quente", track: 4 }
    ]
  },
  {
    tagline: "EXPRESSÃO PESSOAL",
    text: "Se você fosse criar algo hoje, o que seria?",
    options: [
      { text: "Uma colagem ou peça artesanal repleta de detalhes", track: 6 },
      { text: "Uma canção sincera escrita no bloco de notas", track: 12 },
      { text: "Um poema ou carta sobre vulnerabilidade", track: 1 },
      { text: "Uma fotografia poética de um detalhe simples", track: 7 }
    ]
  },
  {
    tagline: "CORAGEM",
    text: "Qual mensagem você precisa ouvir no dia de hoje?",
    options: [
      { text: "'Você não precisa fugir, você é forte o bastante para ficar.'", track: 8 },
      { text: "'A beleza está no processo, não na perfeição.'", track: 5 },
      { text: "'Amar sempre vale a pena, mesmo com as incertezas.'", track: 1 },
      { text: "'Coisas maravilhosas ainda estão por acontecer.'", track: 10 }
    ]
  },
  {
    tagline: "ESSÊNCIA",
    text: "No fim das contas, qual palavra resume sua busca atual?",
    options: [
      { text: "Autenticidade", track: 12 },
      { text: "Doçura", track: 7 },
      { text: "Sincronia", track: 9 },
      { text: "Verdade", track: 11 }
    ]
  }
];

// ESTADO DO QUIZ
let currentQuestionIndex = 0;
let trackScores = {};

// INICIALIZAR PONTUAÇÃO
function initScores() {
  trackScores = {};

  for (let i = 1; i <= 12; i++) {
    trackScores[i] = 0;
  }
}

// NAVEGAÇÃO ENTRE TELAS
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  const targetScreen = document.getElementById(screenId);

  if (!targetScreen) {
    console.error(`A tela "${screenId}" não foi encontrada no HTML.`);
    return;
  }

  targetScreen.classList.add('active');
}

// INICIAR QUIZ
function startQuiz() {
  initScores();
  currentQuestionIndex = 0;
  showScreen('screen-quiz');
  renderQuestion();
}

// RENDERIZAR PERGUNTA
function renderQuestion() {
  const q = questions[currentQuestionIndex];

  if (!q) {
    console.error('Pergunta não encontrada. Verifique o índice do quiz.');
    return;
  }

  // Atualizar contadores e barra de progresso
  document.getElementById('current-question-num').textContent = currentQuestionIndex + 1;
  document.getElementById('total-questions-num').textContent = questions.length;

  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
  document.getElementById('progress-bar').style.width = `${progressPercent}%`;

  // Preencher textos
  document.getElementById('question-tagline').textContent = q.tagline;
  document.getElementById('question-text').textContent = q.text;

  // Renderizar opções
  const container = document.getElementById('options-container');
  container.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'glass-option';
    btn.type = 'button';
    btn.onclick = () => selectOption(opt.track);

    const bullet = document.createElement('span');
    bullet.className = 'option-bullet';
    bullet.textContent = String.fromCharCode(65 + idx); // A, B, C, D

    const label = document.createElement('span');
    label.textContent = opt.text;

    btn.appendChild(bullet);
    btn.appendChild(label);
    container.appendChild(btn);
  });
}

// SELECIONAR OPÇÃO
function selectOption(trackId) {
  if (!Object.prototype.hasOwnProperty.call(trackScores, trackId)) {
    console.error(`A faixa ${trackId} não existe na pontuação.`);
    return;
  }

  trackScores[trackId] += 1;
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    calculateAndShowResult();
  }
}

// ATUALIZAR PLAYER INCORPORADO DO SPOTIFY
function updateSpotifyPlayer(track) {
  const player = document.getElementById('spotify-player');
  const container = document.getElementById('spotify-player-container');

  // Se o iframe ainda não foi inserido no HTML, o quiz continua funcionando.
  if (!player || !container) {
    console.warn(
      'Player do Spotify não encontrado. Confira se o HTML contém #spotify-player-container e #spotify-player.'
    );
    return;
  }

  const spotifyId = typeof track.spotifyId === 'string'
    ? track.spotifyId.trim()
    : '';

  // IDs de faixas do Spotify normalmente têm 22 caracteres alfanuméricos.
  const validSpotifyId = /^[A-Za-z0-9]{22}$/.test(spotifyId);

  if (!validSpotifyId) {
    player.removeAttribute('src');
    container.hidden = true;
    console.info(`Player oculto para "${track.title}": adicione um ID válido do Spotify em spotifyId.`);
    return;
  }

  player.src = `https://open.spotify.com/embed/track/${spotifyId}?utm_source=generator`;
  container.hidden = false;
}

// CALCULAR E MOSTRAR RESULTADO
function calculateAndShowResult() {
  const highestScore = Math.max(...Object.values(trackScores));

  // Se houver empate, escolhe aleatoriamente entre as faixas empatadas.
  const tiedTracks = Object.keys(trackScores).filter(
    trackId => trackScores[trackId] === highestScore
  );

  const winningTrack = tiedTracks[
    Math.floor(Math.random() * tiedTracks.length)
  ];

  const res = tracks[winningTrack];

  if (!res) {
    console.error(`Não foi possível encontrar os dados da faixa ${winningTrack}.`);
    return;
  }

  document.getElementById('res-image').src = res.image;
  document.getElementById('res-image').alt = `Capa da música ${res.title}`;
  document.getElementById('res-track-num').textContent = res.number;
  document.getElementById('res-track-title').textContent = res.title;
  document.getElementById('res-mood-tag').textContent = res.moodTag;
  document.getElementById('res-mood-desc').textContent = res.moodDesc;
  document.getElementById('res-why-desc').textContent = res.whyMatch;

  // Links externos: continuam disponíveis mesmo sem ID de incorporação.
  document.getElementById('btn-spotify').href = res.links.spotify;
  document.getElementById('btn-apple').href = res.links.apple;
  document.getElementById('btn-youtube').href = res.links.youtube;

  // Carrega o player correspondente ao resultado, quando houver ID válido.
  updateSpotifyPlayer(res);

  showScreen('screen-result');
}

// REINICIAR QUIZ
function restartQuiz() {
  // Limpa o player ao sair do resultado, para interromper a reprodução.
  const player = document.getElementById('spotify-player');
  const container = document.getElementById('spotify-player-container');

  if (player) {
    player.removeAttribute('src');
  }

  if (container) {
    container.hidden = true;
  }

  showScreen('screen-intro');
}