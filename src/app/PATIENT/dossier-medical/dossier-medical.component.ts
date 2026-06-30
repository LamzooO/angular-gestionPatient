import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DossierMedicalService } from '../../Services/dossierMedical/dossier-medical.service';
import { PatientService } from '../../Services/patients/patient.service';
import { LoginService } from '../../Services/login/login.service';


@Component({
  selector: 'app-dossier-medical',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './dossier-medical.component.html',
  styleUrl: './dossier-medical.component.css'
})
export class DossierMedicalComponent implements OnInit{
  VoirDossM ;
  idPatient: string = "";

  constructor(private loginService: LoginService, private patientService: PatientService, private dossierMedicalService : DossierMedicalService, private fb: FormBuilder, private router:Router, private route: ActivatedRoute) {
    this.VoirDossM =  fb.group(
      {
        antecedentsMedicaux :['', [Validators.required]],
        allergies :['', [Validators.required]],
        traitements :['', [Validators.required]],
        antecedentsFamiliaux :['', [Validators.required]],
      });
  }

  ngOnInit(): void {
    const patientMail = this.loginService.RecupMailUserConn();
    const patient = this.patientService.recupPatientByMail(patientMail);
    this.idPatient = patient.id;
    this.chargerDossM();
  }

  chargerDossM(): void {
    const dossier = this.dossierMedicalService.recupDossierMByIdPatient(this.idPatient);
    if (dossier.antecedentsMedicaux && dossier.allergies && dossier.traitements && dossier.antecedentsFamiliaux) {
      this.VoirDossM.patchValue({
        antecedentsMedicaux: dossier.antecedentsMedicaux,
        allergies: dossier.allergies,
        traitements: dossier.traitements,
        antecedentsFamiliaux: dossier.antecedentsFamiliaux,
      });
    }
  }
}
