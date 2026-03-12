import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Card, Player, WORD_PAIRS } from '../../models/game.models';

@Component({
  selector: 'app-game-board',
  templateUrl: './game-board.component.html',
  styleUrls: ['./game-board.component.css']
})
export class GameBoardComponent implements OnInit {
  @Input() players: Player[] = [];
  @Output() backToMenu = new EventEmitter<void>();

  cards: Card[] = [];
  currentPlayerIndex: number = 0;
  flippedCards: Card[] = [];
  isLocked: boolean = false;
  totalPairs: number = 8;
  matchedPairs: number = 0;
  gameOver: boolean = false;
  showMatch: boolean = false;
  showMiss: boolean = false;
  turnMessage: string = '';

  ngOnInit(): void {
    this.initGame();
  }

  initGame(): void {
    this.matchedPairs = 0;
    this.gameOver = false;
    this.flippedCards = [];
    this.isLocked = false;
    this.currentPlayerIndex = 0;
    this.showMatch = false;
    this.showMiss = false;
    this.players.forEach(p => { p.score = 0; p.matches = 0; });

    const selected = this.shuffle([...WORD_PAIRS]).slice(0, this.totalPairs);

    const cards: Card[] = [];
    selected.forEach((pair, idx) => {
      cards.push({ id: idx * 2, pairId: idx, text: pair.english, language: 'english', isFlipped: false, isMatched: false });
      cards.push({ id: idx * 2 + 1, pairId: idx, text: pair.hebrew, language: 'hebrew', isFlipped: false, isMatched: false });
    });
    this.cards = this.shuffle(cards);
  }

  shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  onCardClick(card: Card): void {
    if (this.isLocked || card.isFlipped || card.isMatched) return;
    if (this.flippedCards.length === 2) return;

    card.isFlipped = true;
    this.flippedCards.push(card);

    if (this.flippedCards.length === 2) {
      this.isLocked = true;
      this.checkMatch();
    }
  }

  checkMatch(): void {
    const [a, b] = this.flippedCards;
    const isMatch = a.pairId === b.pairId;

    if (isMatch) {
      this.showMatch = true;
      setTimeout(() => {
        a.isMatched = true;
        b.isMatched = true;
        this.players[this.currentPlayerIndex].matches++;
        this.players[this.currentPlayerIndex].score += 10;
        this.matchedPairs++;
        this.flippedCards = [];
        this.isLocked = false;
        this.showMatch = false;
        if (this.matchedPairs === this.totalPairs) {
          this.gameOver = true;
        }
      }, 900);
    } else {
      this.showMiss = true;
      setTimeout(() => {
        a.isFlipped = false;
        b.isFlipped = false;
        this.flippedCards = [];
        this.isLocked = false;
        this.showMiss = false;
        if (this.players.length > 1) {
          this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
        }
      }, 1100);
    }
  }

  get currentPlayer(): Player {
    return this.players[this.currentPlayerIndex];
  }

  get winner(): Player | null {
    if (!this.gameOver) return null;
    if (this.players.length === 1) return this.players[0];
    const sorted = [...this.players].sort((a, b) => b.matches - a.matches);
    if (sorted[0].matches === sorted[1].matches) return null; // tie
    return sorted[0];
  }

  get isTie(): boolean {
    if (!this.gameOver || this.players.length === 1) return false;
    return this.players[0].matches === this.players[1].matches;
  }

  onPlayAgain(): void {
    this.initGame();
  }

  onBackToMenu(): void {
    this.backToMenu.emit();
  }
}
