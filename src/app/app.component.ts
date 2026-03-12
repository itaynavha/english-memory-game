import { Component } from '@angular/core';
import { Player } from './models/game.models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  gameState: 'start' | 'playing' = 'start';
  players: Player[] = [];

  onStartGame(players: Player[]): void {
    this.players = players;
    this.gameState = 'playing';
  }

  onBackToMenu(): void {
    this.gameState = 'start';
    this.players = [];
  }
}
