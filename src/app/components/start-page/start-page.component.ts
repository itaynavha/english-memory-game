import { Component, Output, EventEmitter } from '@angular/core';
import { Player } from '../../models/game.models';

@Component({
  selector: 'app-start-page',
  templateUrl: './start-page.component.html',
  styleUrls: ['./start-page.component.css']
})
export class StartPageComponent {
  @Output() startGame = new EventEmitter<Player[]>();

  playerCount: number = 1;
  playerNames: string[] = ['', ''];
  errorMsg: string = '';

  setPlayerCount(count: number): void {
    this.playerCount = count;
    this.errorMsg = '';
  }

  onStart(): void {
    const names = this.playerNames.slice(0, this.playerCount).map(n => n.trim());
    if (names.some(n => n === '')) {
      this.errorMsg = 'Please enter a name for every player!';
      return;
    }
    const players: Player[] = names.map(name => ({ name, score: 0, matches: 0 }));
    this.startGame.emit(players);
  }
}
