import { Component } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {MedecinService} from '../../../Services/medecins/medecin.service';
import {LoginService} from '../../../Services/login/login.service';

@Component({
  selector: 'app-admin-ajout-medecin',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-ajout-medecin.component.html',
  styleUrl: './admin-ajout-medecin.component.css'
})
export class AdminAjoutMedecinComponent {
  AjoutF ;

  constructor(private loginService:LoginService,  private fb: FormBuilder, private router:Router, private medecinService:MedecinService) {
    this.AjoutF =  fb.group(
      {
        prenom :['', [Validators.required]],
        nom :['', [Validators.required]],
        specialite :['', [Validators.required]],
        mail :['', [Validators.required]],
        telephone :['', [Validators.required]],
      });
  }
  save(){
    this.medecinService.Ajouter(this.AjoutF.value)

    this.loginService.AjouterUser({
      email: this.AjoutF.value.mail,
      password: 'p',
      role: 'Medecin'
    });
    this.router.navigateByUrl("Admin/AdminListM");
  }
  isvalidate(field: string){
    const fcontrole = this.AjoutF.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
