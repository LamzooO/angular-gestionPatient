import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgIf} from '@angular/common';
import {PatientService} from '../../../Services/patients/patient.service';
import {DossierMedicalService} from '../../../Services/dossierMedical/dossier-medical.service';
import {ActivatedRoute, Router} from '@angular/router';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';

@Component({
  selector: 'app-medecin-modifie-dossier-medical-patient',
  standalone:true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './medecin-modifie-dossier-medical-patient.component.html',
  styleUrl: './medecin-modifie-dossier-medical-patient.component.css'
})
export class MedecinModifieDossierMedicalPatientComponent implements  OnInit{
  ModifDossM ;
  rendezVous: any ="";
  idRV: string = "";
  idPatient: string = "";

  constructor(private rvService:RendezVousService, private patientService: PatientService, private dossierMedicalService : DossierMedicalService, private fb: FormBuilder, private router:Router, private route: ActivatedRoute) {
    this.ModifDossM =  fb.group(
      {
        antecedentsMedicaux :['', [Validators.required]],
        allergies :['', [Validators.required]],
        traitements :['', [Validators.required]],
        antecedentsFamiliaux :['', [Validators.required]],
      });
  }

  ngOnInit(): void {
    this.idRV = this.route.snapshot.params['idRV'];
    this.rendezVous = this.rvService.recupRvById(this.idRV);
    this.idPatient = this.RecupIdPatient(this.rendezVous.patient);
    this.chargerDossM();
  }

  save(){

    this.router.navigateByUrl("/Medecin/MedecinDetailRV/"+this.idRV);
  }
  RecupIdPatient(mailPatient:string ) :string{
    const patient = this.patientService.recupPatientByMail(mailPatient);
    return patient.id;
  }
  chargerDossM(): void {
    const dossier = this.dossierMedicalService.recupDossierMByIdPatient(this.idPatient);
      this.ModifDossM.patchValue({
        antecedentsMedicaux: dossier.antecedentsMedicaux,
        allergies: dossier.allergies,
        traitements: dossier.traitements,
        antecedentsFamiliaux: dossier.antecedentsFamiliaux,
      });
  }

  isvalidate(field: string){
    const fcontrole = this.ModifDossM.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }

}
