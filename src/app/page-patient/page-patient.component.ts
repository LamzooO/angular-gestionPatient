import { Component } from '@angular/core';
import { NavbarPatientComponent } from "../Navbars/navbar-patient/navbar-patient.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-page-patient',
  standalone:true,
  imports: [NavbarPatientComponent, RouterOutlet],
  templateUrl: './page-patient.component.html',
  styleUrl: './page-patient.component.css'
})
export class PagePatientComponent {

}
