/**
 * Stars & Moons Tic-Tac-Toe
 * Pure Vanilla JavaScript
 */

// ==========================================
// Winning Combinations
// ==========================================
const WINNING_COMBOS = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3
  [0, 3, 6], // Col 1
  [1, 4, 7], // Col 2
  [2, 5, 8], // Col 3
  [0, 4, 8], // Diag 1
  [2, 4, 6], // Diag 2
];

// ==========================================
// Web Audio API Synthesizer (Native JS)
// ==========================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem('ttt_muted') === 'true';
    } catch (e) {
      this.muted = false;
    }
  }

  initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  isMuted() {
    return this.muted;
  }

  setMuted(val) {
    this.muted = val;
    try {
      localStorage.setItem('ttt_muted', String(val));
    } catch (e) {
      // ignore
    }
  }

  playClick() {
    if (this.muted) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  playMove(player) {
    if (this.muted) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    if (player === 'X') {
      // Star Sparkle chime
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08); // A5
    } else {
      // Moon Dreamy chime
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.09); // A4
    }

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  playWin() {
    if (this.muted) return;
    this.initCtx();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = now + idx * 0.08;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.18, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.35);
    });
  }

  playDraw() {
    if (this.muted) return;
    this.initCtx();
    if (!this.ctx) return;

    const notes = [587.33, 523.25, 440]; // D5, C5, A4
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = now + idx * 0.09;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.15, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.25);
    });
  }
}

// ==========================================
// Canvas Confetti Particle Generator (Pure JS)
// ==========================================
class ConfettiCannon {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.animId = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  fire() {
    this.resize();
    const colors = ['#e11d48', '#fb7185', '#fbbf24', '#be123c', '#fde68a', '#9f1239', '#fecdd3'];
    const originX = this.canvas.width / 2;
    const originY = this.canvas.height * 0.65;

    for (let i = 0; i < 75; i++) {
      const angle = (Math.PI * 2 * Math.random()) - Math.PI / 2;
      const speed = Math.random() * 12 + 6;
      this.particles.push({
        x: originX,
        y: originY,
        w: Math.random() * 8 + 6,
        h: Math.random() * 8 + 6,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        opacity: 1,
      });
    }

    if (!this.animId) {
      this.loop();
    }
  }

  loop = () => {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.vx *= 0.98; // friction
      p.rotation += p.vRot;
      p.opacity -= 0.012;

      if (p.opacity <= 0 || p.y > this.canvas.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animId = requestAnimationFrame(this.loop);
    } else {
      this.animId = null;
    }
  };
}

// ==========================================
// Minimax & AI Engine (Pure JS)
// ==========================================
function checkWinner(board) {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: combo };
    }
  }
  return { winner: null, line: null };
}

function isBoardFull(board) {
  return board.every((cell) => cell !== null);
}

function getAvailableMoves(board) {
  const moves = [];
  board.forEach((cell, idx) => {
    if (cell === null) moves.push(idx);
  });
  return moves;
}

function minimax(currentBoard, depth, isMaximizing, aiPlayer, humanPlayer) {
  const { winner } = checkWinner(currentBoard);
  if (winner === aiPlayer) return 10 - depth;
  if (winner === humanPlayer) return depth - 10;
  if (isBoardFull(currentBoard)) return 0;

  const availableMoves = getAvailableMoves(currentBoard);

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of availableMoves) {
      currentBoard[move] = aiPlayer;
      const evaluation = minimax(currentBoard, depth + 1, false, aiPlayer, humanPlayer);
      currentBoard[move] = null;
      maxEval = Math.max(maxEval, evaluation);
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of availableMoves) {
      currentBoard[move] = humanPlayer;
      const evaluation = minimax(currentBoard, depth + 1, true, aiPlayer, humanPlayer);
      currentBoard[move] = null;
      minEval = Math.min(minEval, evaluation);
    }
    return minEval;
  }
}

function getBestMove(board, aiPlayer) {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  const availableMoves = getAvailableMoves(board);

  // If first move and center is free, take center
  if (availableMoves.length === 9) return 4;
  if (availableMoves.length === 8 && board[4] === null) return 4;

  let bestVal = -Infinity;
  let bestMove = availableMoves[0];

  for (const move of availableMoves) {
    board[move] = aiPlayer;
    const moveVal = minimax(board, 0, false, aiPlayer, humanPlayer);
    board[move] = null;

    if (moveVal > bestVal) {
      bestVal = moveVal;
      bestMove = move;
    }
  }

  return bestMove;
}

function getAIMove(board, aiPlayer, difficulty) {
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) return -1;

  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';

  if (difficulty === 'easy') {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  if (difficulty === 'medium') {
    // 1. Can AI win immediately?
    for (const move of availableMoves) {
      board[move] = aiPlayer;
      if (checkWinner(board).winner === aiPlayer) {
        board[move] = null;
        return move;
      }
      board[move] = null;
    }

    // 2. Can Human win immediately? Block it!
    for (const move of availableMoves) {
      board[move] = humanPlayer;
      if (checkWinner(board).winner === humanPlayer) {
        board[move] = null;
        return move;
      }
      board[move] = null;
    }

    // 3. 70% Minimax, 30% Random
    if (Math.random() < 0.7) {
      return getBestMove(board, aiPlayer);
    } else {
      return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }
  }

  // Unbeatable Master
  return getBestMove(board, aiPlayer);
}

// ==========================================
// SVG Marker Template Generators
// ==========================================
function getStarSVG(isWinning = false) {
  return `
    <svg viewBox="0 0 100 100" class="marker-svg ${isWinning ? 'winning' : ''}">
      <defs>
        <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fda4af" />
          <stop offset="35%" stop-color="#fb7185" />
          <stop offset="70%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#9f1239" />
        </linearGradient>
        <filter id="starGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#e11d48" flood-opacity="0.6" />
        </filter>
      </defs>
      <!-- Main Sparkle Star -->
      <path d="M 50,12 C 50,36 36,50 12,50 C 36,50 50,64 50,88 C 50,64 64,50 88,50 C 64,50 50,36 50,12 Z"
            fill="url(#starGrad)" filter="url(#starGlow)" />
      <!-- Diagonal Rays -->
      <path d="M 50,28 C 50,42 42,50 28,50 C 42,50 50,58 50,72 C 50,58 58,50 72,50 C 58,50 50,42 50,28 Z"
            fill="#ffffff" opacity="0.4" transform="rotate(45 50 50)" />
      <!-- Center highlight -->
      <circle cx="50" cy="50" r="5.5" fill="#ffffff" opacity="0.95" />
      <!-- Twinkle Dots -->
      <circle cx="22" cy="22" r="3" fill="#fb7185" opacity="0.9" />
      <circle cx="78" cy="78" r="3" fill="#fb7185" opacity="0.9" />
      <circle cx="78" cy="24" r="2.2" fill="#fda4af" opacity="0.8" />
      <circle cx="22" cy="76" r="2.2" fill="#fda4af" opacity="0.8" />
      <path d="M 44,44 L 46,41 L 48,44 L 46,47 Z" fill="#ffffff" opacity="0.95" />
    </svg>
  `;
}

function getMoonSVG(isWinning = false) {
  return `
    <svg viewBox="0 0 100 100" class="marker-svg ${isWinning ? 'winning' : ''}">
      <defs>
        <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="45%" stop-color="#fbbf24" />
          <stop offset="85%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fb7185" />
        </linearGradient>
        <filter id="moonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#f59e0b" flood-opacity="0.55" />
        </filter>
      </defs>
      <!-- Main Cute Crescent Moon -->
      <path d="M 64,15 C 38,18 20,36 20,56 C 20,76 38,94 64,97 C 46,86 37,70 37,56 C 37,41 47,26 64,15 Z"
            fill="url(#moonGrad)" filter="url(#moonGlow)" />
      <!-- Sleepy Eye Detail -->
      <path d="M 31,52 Q 34,56 37,52" stroke="#fff1f2" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.9" />
      <!-- Soft Blush -->
      <circle cx="34" cy="60" r="3.2" fill="#f43f5e" opacity="0.6" />
      <!-- Baby Star Companion -->
      <path d="M 68,42 C 68,48 64,51 58,51 C 64,51 68,54 68,60 C 68,54 72,51 78,51 C 72,51 68,48 68,42 Z"
            fill="#fbbf24" filter="url(#moonGlow)" />
      <circle cx="68" cy="51" r="2" fill="#ffffff" opacity="0.95" />
      <!-- Twinkle Dots -->
      <circle cx="75" cy="26" r="2.4" fill="#fbbf24" opacity="0.85" />
      <circle cx="72" cy="74" r="2.6" fill="#fbbf24" opacity="0.8" />
      <circle cx="20" cy="30" r="1.8" fill="#ffffff" opacity="0.85" />
    </svg>
  `;
}

// ==========================================
// Main Application State & Controller (Pure JS)
// ==========================================
class TicTacToeApp {
  constructor() {
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.gameMode = 'ai';
    this.aiDifficulty = 'medium';
    this.humanPlayerChoice = 'X';
    this.isGameOver = false;
    this.isAiThinking = false;
    this.winner = null;
    this.winningLine = null;
    this.history = [];
    this.aiTimer = null;

    this.score = {
      xWins: 0,
      oWins: 0,
      draws: 0,
      totalGames: 0,
      currentStreak: {
        player: null,
        count: 0,
      },
    };

    this.sound = new SoundFX();
    const canvas = document.getElementById('confetti-canvas');
    this.confetti = new ConfettiCannon(canvas);

    this.loadSavedState();
    this.bindDOM();
    this.attachEvents();
    this.render();
  }

  loadSavedState() {
    try {
      const savedScore = localStorage.getItem('ttt_score_state');
      if (savedScore) {
        this.score = JSON.parse(savedScore);
      }
    } catch (e) {
      // ignore
    }
  }

  saveScore() {
    try {
      localStorage.setItem('ttt_score_state', JSON.stringify(this.score));
    } catch (e) {
      // ignore
    }
  }

  bindDOM() {
    this.elStreakBanner = document.getElementById('streak-banner');
    this.elStreakText = document.getElementById('streak-text');
    this.elCardX = document.getElementById('player-x-card');
    this.elCardO = document.getElementById('player-o-card');
    this.elScoreX = document.getElementById('score-x-val');
    this.elScoreO = document.getElementById('score-o-val');
    this.elScoreTies = document.getElementById('score-ties-val');
    this.elStatusX = document.getElementById('status-x');
    this.elStatusO = document.getElementById('status-o');
    this.elLabelX = document.getElementById('label-x');
    this.elLabelO = document.getElementById('label-o');
    this.elTiesGamesCount = document.getElementById('ties-games-count');
    this.elCells = Array.from(document.querySelectorAll('.cell-btn'));
    this.elAiOverlay = document.getElementById('ai-overlay');
    this.elStrikeSvg = document.getElementById('strike-svg');
    this.elAnnouncementBanner = document.getElementById('announcement-banner');
    this.elBannerTitle = document.getElementById('banner-title');
    this.elBannerDesc = document.getElementById('banner-desc');
    this.elBtnPlayAgain = document.getElementById('play-again-btn');
    this.elBtnModePvp = document.getElementById('mode-pvp-btn');
    this.elBtnModeAi = document.getElementById('mode-ai-btn');
    this.elAiSettingsPanel = document.getElementById('ai-settings-panel');
    this.elDiffBtns = {
      easy: document.getElementById('diff-easy-btn'),
      medium: document.getElementById('diff-medium-btn'),
      unbeatable: document.getElementById('diff-unbeatable-btn'),
    };
    this.elChoiceBtns = {
      X: document.getElementById('play-as-x-btn'),
      O: document.getElementById('play-as-o-btn'),
    };
    this.elBtnUndo = document.getElementById('undo-btn');
    this.elBtnSound = document.getElementById('toggle-sound-btn');
    this.elSoundIconContainer = document.getElementById('sound-icon');
    this.elBtnRestart = document.getElementById('reset-round-btn');
    this.elBtnResetScore = document.getElementById('reset-match-btn');
  }

  attachEvents() {
    // Cell clicks
    this.elCells.forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index || '-1', 10);
        if (index >= 0) this.handleCellClick(index);
      });
    });

    // Play again
    this.elBtnPlayAgain.addEventListener('click', () => this.handleNextRound());

    // Mode switches
    this.elBtnModePvp.addEventListener('click', () => {
      this.sound.playClick();
      this.gameMode = 'pvp';
      this.handleNextRound();
    });

    this.elBtnModeAi.addEventListener('click', () => {
      this.sound.playClick();
      this.gameMode = 'ai';
      this.handleNextRound();
    });

    // AI Difficulty buttons
    ['easy', 'medium', 'unbeatable'].forEach((diff) => {
      this.elDiffBtns[diff].addEventListener('click', () => {
        this.sound.playClick();
        this.aiDifficulty = diff;
        this.handleNextRound();
      });
    });

    // Player Choice buttons
    ['X', 'O'].forEach((choice) => {
      this.elChoiceBtns[choice].addEventListener('click', () => {
        this.sound.playClick();
        this.humanPlayerChoice = choice;
        this.handleNextRound();
      });
    });

    // Toolbar actions
    this.elBtnUndo.addEventListener('click', () => this.handleUndo());
    this.elBtnSound.addEventListener('click', () => this.toggleSound());
    this.elBtnRestart.addEventListener('click', () => {
      this.sound.playClick();
      this.handleNextRound();
    });
    this.elBtnResetScore.addEventListener('click', () => {
      this.sound.playClick();
      this.handleResetMatch();
    });
  }

  handleCellClick(index) {
    if (this.isGameOver || this.isAiThinking || this.board[index] !== null) return;

    if (this.gameMode === 'ai') {
      if (this.currentPlayer !== this.humanPlayerChoice) return;
      this.makeMove(index, this.humanPlayerChoice);
    } else {
      this.makeMove(index, this.currentPlayer);
    }
  }

  makeMove(index, player) {
    if (this.board[index] !== null || this.isGameOver) return;

    this.board[index] = player;
    this.sound.playMove(player);
    this.history.push({ board: [...this.board], player, index });

    const { winner, line } = checkWinner(this.board);

    if (winner) {
      this.winner = winner;
      this.winningLine = line;
      this.isGameOver = true;
      this.handleGameWin(winner);
    } else if (isBoardFull(this.board)) {
      this.isGameOver = true;
      this.handleGameDraw();
    } else {
      this.currentPlayer = player === 'X' ? 'O' : 'X';
    }

    this.render();

    // Trigger AI if applicable
    if (!this.isGameOver && this.gameMode === 'ai') {
      const aiPlayer = this.humanPlayerChoice === 'X' ? 'O' : 'X';
      if (this.currentPlayer === aiPlayer) {
        this.triggerAIMove(aiPlayer);
      }
    }
  }

  triggerAIMove(aiPlayer) {
    this.isAiThinking = true;
    this.render();

    const delay = Math.floor(Math.random() * 200) + 380;
    this.aiTimer = window.setTimeout(() => {
      this.isAiThinking = false;
      const move = getAIMove(this.board, aiPlayer, this.aiDifficulty);
      if (move !== -1) {
        this.makeMove(move, aiPlayer);
      }
    }, delay);
  }

  handleGameWin(winner) {
    this.sound.playWin();
    this.confetti.fire();

    const isStreakContinuing = this.score.currentStreak.player === winner;
    this.score = {
      ...this.score,
      xWins: winner === 'X' ? this.score.xWins + 1 : this.score.xWins,
      oWins: winner === 'O' ? this.score.oWins + 1 : this.score.oWins,
      totalGames: this.score.totalGames + 1,
      currentStreak: {
        player: winner,
        count: isStreakContinuing ? this.score.currentStreak.count + 1 : 1,
      },
    };
    this.saveScore();
  }

  handleGameDraw() {
    this.sound.playDraw();
    this.score = {
      ...this.score,
      draws: this.score.draws + 1,
      totalGames: this.score.totalGames + 1,
      currentStreak: {
        player: null,
        count: 0,
      },
    };
    this.saveScore();
  }

  handleNextRound() {
    if (this.aiTimer) clearTimeout(this.aiTimer);
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.isGameOver = false;
    this.isAiThinking = false;
    this.winner = null;
    this.winningLine = null;
    this.history = [];
    this.render();

    // If AI starts first
    if (this.gameMode === 'ai' && this.humanPlayerChoice === 'O') {
      this.triggerAIMove('X');
    }
  }

  handleResetMatch() {
    this.handleNextRound();
    this.score = {
      xWins: 0,
      oWins: 0,
      draws: 0,
      totalGames: 0,
      currentStreak: { player: null, count: 0 },
    };
    this.saveScore();
    this.render();
  }

  handleUndo() {
    if (this.history.length === 0 || this.isGameOver || this.isAiThinking) return;
    this.sound.playClick();

    if (this.gameMode === 'ai') {
      let stepsToUndo = 2;
      if (this.history.length === 1) stepsToUndo = 1;

      this.history = this.history.slice(0, Math.max(0, this.history.length - stepsToUndo));
      this.board =
        this.history.length > 0
          ? [...this.history[this.history.length - 1].board]
          : Array(9).fill(null);
      this.currentPlayer = this.humanPlayerChoice;
    } else {
      this.history = this.history.slice(0, this.history.length - 1);
      this.board =
        this.history.length > 0
          ? [...this.history[this.history.length - 1].board]
          : Array(9).fill(null);
      this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    this.render();
  }

  toggleSound() {
    const nextMuted = !this.sound.isMuted();
    this.sound.setMuted(nextMuted);
    if (!nextMuted) this.sound.playClick();
    this.updateSoundIcon();
  }

  updateSoundIcon() {
    const isMuted = this.sound.isMuted();
    this.elSoundIconContainer.innerHTML = isMuted
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fda4af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffe4e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
  }

  render() {
    const isXActive = !this.isGameOver && this.currentPlayer === 'X';
    const isOActive = !this.isGameOver && this.currentPlayer === 'O';
    const isXWinner = this.isGameOver && this.winner === 'X';
    const isOWinner = this.isGameOver && this.winner === 'O';

    // 1. Streak Banner
    if (this.score.currentStreak.count >= 2 && this.score.currentStreak.player) {
      const isStreakHuman =
        this.gameMode === 'pvp' ||
        (this.score.currentStreak.player === this.humanPlayerChoice);
      const name = this.score.currentStreak.player === 'X'
        ? (isStreakHuman ? 'Star (Player X)' : 'Star AI')
        : (isStreakHuman ? 'Moon (Player O)' : 'Moon AI');

      this.elStreakText.textContent = `${name} has ${this.score.currentStreak.count} wins in a row! ✨`;
      this.elStreakBanner.classList.add('visible');
    } else {
      this.elStreakBanner.classList.remove('visible');
    }

    // 2. Scoreboard
    this.elScoreX.textContent = String(this.score.xWins);
    this.elScoreO.textContent = String(this.score.oWins);
    this.elScoreTies.textContent = String(this.score.draws);
    this.elTiesGamesCount.textContent = `${this.score.totalGames} ${this.score.totalGames === 1 ? 'match' : 'matches'}`;

    const isPlayerXHuman = this.gameMode === 'pvp' || this.humanPlayerChoice === 'X';
    const isPlayerOHuman = this.gameMode === 'pvp' || this.humanPlayerChoice === 'O';

    this.elLabelX.textContent = isPlayerXHuman ? 'Star (X)' : 'Star (AI)';
    this.elLabelO.textContent = isPlayerOHuman ? 'Moon (O)' : `Moon (${this.aiDifficulty})`;

    // Card X Status
    this.elCardX.classList.toggle('active', isXActive);
    this.elCardX.classList.toggle('winner', isXWinner);
    if (isXActive) {
      this.elStatusX.innerHTML = `<span class="turn-pill">✨ Turn</span>`;
    } else if (isXWinner) {
      this.elStatusX.innerHTML = `<span class="win-pill">✨ Won!</span>`;
    } else {
      const winPct = this.score.totalGames > 0 ? Math.round((this.score.xWins / this.score.totalGames) * 100) : null;
      this.elStatusX.innerHTML = `<span>${winPct !== null ? `${winPct}% wins` : 'Ready'}</span>`;
    }

    // Card O Status
    this.elCardO.classList.toggle('active', isOActive);
    this.elCardO.classList.toggle('winner', isOWinner);
    if (isOActive) {
      this.elStatusO.innerHTML = `<span class="turn-pill o-pill">🌙 Turn</span>`;
    } else if (isOWinner) {
      this.elStatusO.innerHTML = `<span class="win-pill">🌙 Won!</span>`;
    } else {
      const winPct = this.score.totalGames > 0 ? Math.round((this.score.oWins / this.score.totalGames) * 100) : null;
      this.elStatusO.innerHTML = `<span>${winPct !== null ? `${winPct}% wins` : 'Ready'}</span>`;
    }

    // 3. Grid Cells
    this.elCells.forEach((btn, idx) => {
      const cellVal = this.board[idx];
      const isWinnerCell = this.winningLine ? this.winningLine.includes(idx) : false;
      const isClickable = !cellVal && !this.isGameOver && !this.isAiThinking;

      btn.classList.toggle('filled', !!cellVal);
      btn.classList.toggle('winning-cell', isWinnerCell);
      btn.disabled = !isClickable;

      if (cellVal === 'X') {
        btn.innerHTML = getStarSVG(isWinnerCell);
      } else if (cellVal === 'O') {
        btn.innerHTML = getMoonSVG(isWinnerCell);
      } else {
        btn.innerHTML = '';
      }
    });

    // 4. Strike Line
    if (this.winningLine) {
      const [a, , c] = this.winningLine;
      const centers = [
        { x: 16.66, y: 16.66 }, { x: 50.0, y: 16.66 }, { x: 83.33, y: 16.66 },
        { x: 16.66, y: 50.0 },  { x: 50.0, y: 50.0 },  { x: 83.33, y: 50.0 },
        { x: 16.66, y: 83.33 }, { x: 50.0, y: 83.33 }, { x: 83.33, y: 83.33 },
      ];
      const start = centers[a];
      const end = centers[c];

      this.elStrikeSvg.innerHTML = `
        <defs>
          <linearGradient id="strikeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fb7185" />
            <stop offset="50%" stop-color="#e11d48" />
            <stop offset="100%" stop-color="#fbbf24" />
          </linearGradient>
          <filter id="strikeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="6" flood-color="#e11d48" flood-opacity="0.8" />
          </filter>
        </defs>
        <line x1="${start.x}%" y1="${start.y}%" x2="${end.x}%" y2="${end.y}%"
              stroke="url(#strikeGrad)" stroke-width="7" stroke-linecap="round"
              filter="url(#strikeGlow)" class="strike-line" />
      `;
    } else {
      this.elStrikeSvg.innerHTML = '';
    }

    // 5. AI Thinking Overlay
    this.elAiOverlay.classList.toggle('visible', this.isAiThinking);

    // 6. Announcement Banner
    if (this.isGameOver) {
      if (this.winner) {
        let msg = '';
        if (this.gameMode === 'ai') {
          msg = this.winner === this.humanPlayerChoice
            ? '✨ You won the match! ✨'
            : '🌙 AI won this round!';
        } else {
          msg = this.winner === 'X'
            ? '✨ Star (Player X) Wins! ✨'
            : '🌙 Moon (Player O) Wins! ✨';
        }
        this.elBannerTitle.textContent = msg;
        this.elBannerDesc.textContent = 'Three celestial markers aligned in harmony.';
      } else {
        this.elBannerTitle.textContent = "🤝 It's a peaceful tie!";
        this.elBannerDesc.textContent = 'A balanced match! Ready for the next round?';
      }
      this.elAnnouncementBanner.classList.add('visible');
    } else {
      this.elAnnouncementBanner.classList.remove('visible');
    }

    // 7. Mode & AI Controls
    this.elBtnModePvp.classList.toggle('active', this.gameMode === 'pvp');
    this.elBtnModeAi.classList.toggle('active', this.gameMode === 'ai');
    this.elAiSettingsPanel.classList.toggle('hidden', this.gameMode !== 'ai');

    ['easy', 'medium', 'unbeatable'].forEach((diff) => {
      this.elDiffBtns[diff].classList.toggle('active', this.aiDifficulty === diff);
    });

    this.elChoiceBtns['X'].classList.toggle('active', this.humanPlayerChoice === 'X');
    this.elChoiceBtns['O'].classList.toggle('active-amber', this.humanPlayerChoice === 'O');

    // 8. Toolbar Buttons
    const canUndo =
      !this.isGameOver &&
      !this.isAiThinking &&
      (this.gameMode === 'ai'
        ? this.history.length >= 1 && this.currentPlayer === this.humanPlayerChoice
        : this.history.length > 0);
    this.elBtnUndo.disabled = !canUndo;

    this.updateSoundIcon();
  }
}

// ==========================================
// App Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  new TicTacToeApp();
});
