import { Component } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PatientService} from '../../../Services/patients/patient.service';
import {Router} from '@angular/router';
import {LoginService} from '../../../Services/login/login.service';

@Component({
  selector: 'app-secretaire-ajout-patient',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './secretaire-ajout-patient.component.html',
  styleUrl: './secretaire-ajout-patient.component.css'
})
export class SecretaireAjoutPatientComponent {
  AjoutF ;

  constructor(private loginService : LoginService, private fb: FormBuilder, private patientService: PatientService, private router:Router) {
    this.AjoutF =  fb.group(
      {
        prenomNom :['', [Validators.required]],
        datenaissance :['', [Validators.required]],
        sexe :['', [Validators.required]],
        adresse :['', [Validators.required]],
        mail :['', [Validators.required]],
        telephone :['', [Validators.required]],
        numeroSecuriteSociale :['', [Validators.required]],
      });
  }
  save(){
    this.patientService.Ajouter(this.AjoutF.value)
    this.loginService.AjouterUser({
      email: this.AjoutF.value.mail,
      password: 'passer',
      role: 'Patient'
    });
    this.router.navigateByUrl("Secretaire/SecretaireListP");
  }
  isvalidate(field: string){
    const fcontrole = this.AjoutF.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
