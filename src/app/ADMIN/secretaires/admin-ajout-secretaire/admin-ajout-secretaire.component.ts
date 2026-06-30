import { Component } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {SecretaireService} from '../../../Services/secretaires/secretaire.service';
import {LoginService} from '../../../Services/login/login.service';

@Component({
  selector: 'app-admin-ajout-secretaire',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-ajout-secretaire.component.html',
  styleUrl: './admin-ajout-secretaire.component.css'
})
export class AdminAjoutSecretaireComponent {
  AjoutF ;

  constructor(private fb: FormBuilder, private router:Router, private secretaireService: SecretaireService, private loginService:LoginService) {
    this.AjoutF =  fb.group(
      {
        prenom :['', [Validators.required]],
        nom :['', [Validators.required]],
        mail :['', [Validators.required]],
        telephone :['', [Validators.required]],
      });
  }
  save(){
    this.secretaireService.Ajouter(this.AjoutF.value)

    this.loginService.AjouterUser({
      email: this.AjoutF.value.mail,
      password: 'passer',
      role: 'Secretaire'
    });
    this.router.navigateByUrl("Admin/AdminListS");
  }
  isvalidate(field: string){
    const fcontrole = this.AjoutF.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
