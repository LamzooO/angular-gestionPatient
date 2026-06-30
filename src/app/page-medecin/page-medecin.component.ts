import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {NavbarMedecinComponent} from '../Navbars/navbar-medecin/navbar-medecin.component';

@Component({
  selector: 'app-page-medecin',
  standalone:true,
  imports: [RouterOutlet, NavbarMedecinComponent],
  templateUrl: './page-medecin.component.html',
  styleUrl: './page-medecin.component.css'
})
export class PageMedecinComponent {

}
