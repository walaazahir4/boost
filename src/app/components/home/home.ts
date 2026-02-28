import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Overview } from '../overview/overview';
import { Target } from '../target/target';
import { Key } from '../key/key';
import { Footer } from '../footer/footer';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [Navbar, Overview, Target, Key, Footer, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
