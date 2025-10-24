import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { Services } from './components/services/services';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Faq } from './faq/faq';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Home,Contact,Services,About,Portfolio,Faq],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('msk');
}
