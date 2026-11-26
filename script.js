const PAIRS_DATA = [
    {
        id: 1,
        code: "import turtle",
        icon: "🐢",
        desc: "Trae la librería para dibujar con tortugas"
    },
    {
        id: 2,
        code: "forward(100)",
        icon: "➡️",
        desc: "Mueve la tortuga hacia adelante"
    },
    {
        id: 3,
        code: "penup()",
        icon: "✏️",
        desc: "Levanta el lápiz para moverse sin rayar"
    },
    {
        id: 4,
        code: "random.randint()",
        icon: "🎲",
        desc: "Elige un número entero al azar"
    },
    {
        id: 5,
        code: "time.sleep(1)",
        icon: "⏱️",
        desc: "Pausa el programa por unos segundos"
    },
    {
        id: 6,
        code: "pygame.init()",
        icon: "🎮",
        desc: "Enciende todos los módulos de Pygame"
    },
    {
        id: 7,
        code: "display.set_mode()",
        icon: "🖥️",
        desc: "Crea la ventana principal del videojuego"
    },
    {
        id: 8,
        code: "clock.tick(60)",
        icon: "⚡",
        desc: "Controla la velocidad (FPS) del juego"
    }
];

const boardElement = document.getElementById("game-board");
const movesElement = document.getElementById("moves");
const pairsElement = document.getElementById("pairs");
const timerElement = document.getElementById("timer");
const restartBtn = document.getElementById("restart-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const winModal = document.getElementById("win-modal");
const finalStatsElement = document.getElementById("final-stats");

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;
let timerInterval = null;
let seconds = 0;
let gameStarted = false;

function initGame() {
    // Reiniciar variables
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    seconds = 0;
    gameStarted = false;
    clearInterval(timerInterval);

    // Actualizar interfaz
    movesElement.textContent = "0";
    pairsElement.textContent = "0";
    timerElement.textContent = "00:00";
    winModal.classList.add("hidden");

    // Crear mazo de 16 cartas (8 de código + 8 de descripción)
    const deck = [];
    PAIRS_DATA.forEach(item => {
        deck.push({
            pairId: item.id,
            type: "code",
            icon: item.icon,
            text: item.code
        });
        deck.push({
            pairId: item.id,
            type: "desc",
            icon: "💡",
            text: item.desc
        });
    });

    // Mezclar cartas
    shuffle(deck);

    // Renderizar tablero
    boardElement.innerHTML = "";
    deck.forEach(cardData => {
        const card = createCardElement(cardData);
        boardElement.appendChild(card);
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createCardElement(cardData) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.pairId = cardData.pairId;

    const textClass = cardData.type === "code" ? "card-text-code" : "card-text-desc";
    const frontTypeClass = cardData.type === "code" ? "type-code" : "type-desc";

    card.innerHTML = `
        <div class="card-inner">
            <div class="card-face card-back">
                🐍
                <span>Python</span>
            </div>
            <div class="card-face card-front ${frontTypeClass}">
                <div class="card-icon">${cardData.icon}</div>
                <div class="${textClass}">${cardData.text}</div>
            </div>
        </div>
    `;

    card.addEventListener("click", () => handleCardClick(card));
    return card;
}

function handleCardClick(card) {
    if (lockBoard) return;
    if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

    if (!gameStarted) {
        gameStarted = true;
        startTimer();
    }

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesElement.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.pairId === card2.dataset.pairId;

    if (isMatch) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedPairs++;
        pairsElement.textContent = matchedPairs;
        flippedCards = [];

        if (matchedPairs === PAIRS_DATA.length) {
            endGame();
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
            lockBoard = false;
        }, 1100);
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
        const secs = String(seconds % 60).padStart(2, "0");
        timerElement.textContent = `${mins}:${secs}`;
    }, 1000);
}

function endGame() {
    clearInterval(timerInterval);
    setTimeout(() => {
        finalStatsElement.textContent = `Tiempo: ${timerElement.textContent} | Movimientos: ${moves}`;
        winModal.classList.remove("hidden");
    }, 600);
}

restartBtn.addEventListener("click", initGame);
playAgainBtn.addEventListener("click", initGame);

// Iniciar al cargar
initGame();
