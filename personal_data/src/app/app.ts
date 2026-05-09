import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Personal } from "./personal/personal";

@Component({
  selector: 'app-root',
  imports: [Personal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('personal_data');
}
