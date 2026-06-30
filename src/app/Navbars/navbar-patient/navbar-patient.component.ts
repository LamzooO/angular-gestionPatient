import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../Services/login/login.service';

@Component({
  selector: 'app-navbar-patient',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './navbar-patient.component.html',
  styleUrl: './navbar-patient.component.css'
})
export class NavbarPatientComponent {

  constructor(public loginService: LoginService, private router: Router) {
  }

  Deconnection() {
    this.loginService.Sedeconnecter();
    this.router.navigateByUrl("/");
  }
}
