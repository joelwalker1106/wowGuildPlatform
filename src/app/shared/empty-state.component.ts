import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.css',
  standalone: false,
})
export class EmptyState {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) message!: string;
}
