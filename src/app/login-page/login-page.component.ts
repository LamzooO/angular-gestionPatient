import { Component } from '@angular/core';
import {LoginService} from '../Services/login/login.service';
import {Router} from '@angular/router';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-login-page',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  erreur:string = "";
  loginForm;
  constructor(private loginService : LoginService, private router : Router, private FormB : FormBuilder) {
    this.loginForm = FormB.group({

      login:['',Validators.required],
      password:['',Validators.required]
    });
  }

  connection(){
    if (this.loginService.VerifCon(this.loginForm.value.login,this.loginForm.value.password)){
      const utilisateur = this.loginService.ObtUserByMail(this.loginForm.value.login);
      if (utilisateur.role === 'Admin') {
        this.router.navigateByUrl('/Admin/AdminAccueil');
      } else if (utilisateur.role === 'Secretaire') {
        this.router.navigateByUrl('Secretaire/SecretaireAccueil');
      } else if (utilisateur.role === 'Patient') {
        this.router.navigateByUrl('Patient/PatientAccueil');
      } else if (utilisateur.role === 'Medecin') {
        this.router.navigateByUrl('Medecin/MedecinAccueil');
      }
    }else {
      this.erreur = 'Login ou mot de passe incorrect'
    }
  }
}
