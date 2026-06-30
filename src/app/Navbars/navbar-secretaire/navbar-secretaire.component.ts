import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../Services/login/login.service';

@Component({
  selector: 'app-navbar-secretaire',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './navbar-secretaire.component.html',
  styleUrl: './navbar-secretaire.component.css'
})
export class NavbarSecretaireComponent {
  constructor(public loginService : LoginService, private router : Router) {
  }

  Deconnection(){
    this.loginService.Sedeconnecter();
    this.router.navigateByUrl("/");
  }
}
