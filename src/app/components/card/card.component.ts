import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../../models/game.models';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input() card!: Card;
  @Output() cardClick = new EventEmitter<Card>();

  onClick(): void {
    if (!this.card.isFlipped && !this.card.isMatched) {
      this.cardClick.emit(this.card);
    }
  }
}
