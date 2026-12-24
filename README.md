# Quiz Aron!

Mini aplicação web interativa em HTML, CSS e JavaScript que responde à pergunta: Qual música do álbum Too Close For Running, do aron!, combina com o seu mood hoje?

Um projeto minimalista de uma fã do artista e foi desenvolvido como um exercício prático de estudos em programação básica.

✨ Funcionalidades
- Questionário interativo com 12 perguntas.
- Sistema de pontuação para relacionar as respostas às músicas.
- Exibição da música recomendada e de sua descrição.
-Integração com player e links de plataformas de streaming.


## 📸 Prévia do projeto

### Vizualização do Quiz
![Prévia](images/screenshots/screenshot-home.png)


Acesse a versão publicada do projeto e experimente o quiz diretamente pelo navegador (hospedado no GitHub Pages)!
Link: https://geosilva814.github.io/quiz_aron/


## 🎬Como Funciona?

**Início**: O usuário entra na tela inicial , entende a proposta do quiz e inicia o fluxo sem distrações.

**Raciocínio das 12 perguntas**: Cada pergunta explora camadas sensoriais e emocionais do cotidiano (clima, texturas, postura diante de sentimentos, memórias e intenções do dia) em vez de perguntas literais sobre a letra. A ideia é traduzir um mood em atmosfera sonora.

**Sistema de pontuação**: 
Cada alternativa aponta para uma faixa do álbum. A cada clique, o **script.js** incrementa o contador correspondente no objeto de pontuações (scores). 
Ao final das 12 respostas, o algoritmo percorre as pontuações acumuladas e seleciona a faixa com maior peso (com critério de desempate determinístico na varredura inicial, garantindo sempre um resultado).

**Tela de resultado**: Exibe a colagem visual da faixa vencedora, uma leitura do mood, o motivo do match e os botões de acesso rápido para Spotify, Apple Music e YouTube.



## 📁Estrutura do Projeto
 🔶index.html : Estrutura das telas (introdução, quiz e resultado).
 
 🔷style.css  : Estilos, animações, glassmorphism e media queries.
 
 ♦️script.js  : Dados das 12 faixas, perguntas, pontuação e transição de telas.

**HTML (index.html)**: Define a estrutura semântica e acessível das três etapas (introdução, quiz e resultado), sem depender de frameworks pesados.

**CSS (style.css)**: Controla a identidade visual, variáveis/efeitos de vidro, animações sutis e adaptação responsiva entre celular, tablet e notebook.

**JavaScript (script.js)**: Concentra os dados das faixas e perguntas, a manipulação do DOM, o cálculo de pontuação e a navegação entre telas com lógica clara de fundamentos web.


## 🖥️Como Executar
**Opção 1.:** Acesse o link do teste anexado na seção "Prévia do Projeto"

**Opção 2:** Clone ou baixe os arquivos do repositório.
Abra o index.html diretamente no navegador ou utilize um servidor local (como a extensão Live Server no VS Code).

## 📝Créditos
**Direitos autorais das músicas**: aron! — Too Close For Running.

**Direitos autorais das imagens**: Dos respectivos criadores no Pinterest e a montagem dump pessoal no Canva.
