import {Component, OnInit} from '@angular/core';
import {LoginService} from '../../../Services/login/login.service';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PatientService} from '../../../Services/patients/patient.service';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-admin-modifie-patient',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-modifie-patient.component.html',
  styleUrl: './admin-modifie-patient.component.css'
})
export class AdminModifiePatientComponent implements  OnInit{
  ModifP ;
  mailPatient: string = "";

  constructor(private loginService : LoginService, private fb: FormBuilder, private patientService: PatientService, private router:Router, private  route:ActivatedRoute) {
    this.ModifP =  fb.group(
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
  ngOnInit(): void {
    this.mailPatient= this.route.snapshot.params['mailP'];
    this.chargerInfosP();
  }

  save(){
    this.patientService.Ajouter(this.ModifP.value)
    this.loginService.AjouterUser({
      email: this.ModifP.value.mail,
      password: 'passer',
      role: 'Patient'
    });
    this.router.navigateByUrl("Admin/AdminListP");
  }

  chargerInfosP(): void {
    const patient = this.patientService.recupPatientByMail(this.mailPatient);
    if (patient.prenomNom && patient.datenaissance && patient.sexe && patient.adresse && patient.mail && patient.telephone && patient.numeroSecuriteSociale) {
      this.ModifP.patchValue({
        prenomNom: patient.prenomNom,
        datenaissance: patient.datenaissance,
        sexe: patient.sexe,
        adresse: patient.adresse,
        mail: patient.mail,
        telephone: patient.telephone,
        numeroSecuriteSociale:patient.numeroSecuriteSociale

      });
    }
  }
  isvalidate(field: string){
    const fcontrole = this.ModifP.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
