import { Component } from '@angular/core';
import {NavbarSecretaireComponent} from '../Navbars/navbar-secretaire/navbar-secretaire.component';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-page-secretaire',
  standalone:true,
  imports: [NavbarSecretaireComponent, RouterOutlet],
  templateUrl: './page-secretaire.component.html',
  styleUrl: './page-secretaire.component.css'
})
export class PageSecretaireComponent {

}
