import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../Services/login/login.service';

@Component({
  selector: 'app-navbar-medecin',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './navbar-medecin.component.html',
  styleUrl: './navbar-medecin.component.css'
})
export class NavbarMedecinComponent {
  constructor(public loginService: LoginService, private router: Router) {
  }

  Deconnection() {
    this.loginService.Sedeconnecter();
    this.router.navigateByUrl("/");
  }
}
