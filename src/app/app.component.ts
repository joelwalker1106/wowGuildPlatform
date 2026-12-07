import { Component } from '@angular/core';

interface NavLink {
  path: string;
  label: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: false,
})
export class App {
  readonly links: NavLink[] = [
    { path: '/dashboard', label: '總覽' },
    { path: '/roster', label: '公會名冊' },
    { path: '/sync', label: '同步紀錄' },
  ];
}
