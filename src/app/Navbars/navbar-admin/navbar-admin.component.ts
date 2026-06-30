import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../Services/login/login.service';

@Component({
  selector: 'app-navbar-pageAdmin',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './navbar-admin.component.html',
  styleUrl: './navbar-admin.component.css'
})
export class NavbarAdminComponent {
  constructor(public loginService: LoginService, private router: Router) {
  }

  Deconnection() {
    this.loginService.Sedeconnecter();
    this.router.navigateByUrl("/");
  }
}
