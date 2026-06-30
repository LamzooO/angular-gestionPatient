import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PatientService} from '../../../Services/patients/patient.service';
import {ActivatedRoute, Router} from '@angular/router';
import {DossierMedicalService} from '../../../Services/dossierMedical/dossier-medical.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-ajout-dossier-medical',
  standalone:true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './ajout-dossier-medical.component.html',
  styleUrl: './ajout-dossier-medical.component.css'
})
export class AjoutDossierMedicalComponent implements OnInit{
  AjoutDossM ;
  idPatient: string = "";
  dossierM: boolean = false;
  constructor(private patientService: PatientService, private dossierMedicalService : DossierMedicalService, private fb: FormBuilder, private router:Router, private route: ActivatedRoute) {
    this.AjoutDossM =  fb.group(
      {
        antecedentsMedicaux :['', [Validators.required]],
        allergies :['', [Validators.required]],
        traitements :['', [Validators.required]],
        antecedentsFamiliaux :['', [Validators.required]],
      });
  }

  ngOnInit(): void {
    this.idPatient = this.route.snapshot.params['idP'];
    this.chargerDossM();
  }

  save(){
    this.dossierMedicalService.Ajouter(this.AjoutDossM.value,this.idPatient);
    this.router.navigateByUrl("Secretaire/SecretaireListP");
  }

  chargerDossM(): void {
    const dossier = this.dossierMedicalService.recupDossierMByIdPatient(this.idPatient);
    if (dossier.antecedentsMedicaux && dossier.allergies && dossier.traitements && dossier.antecedentsFamiliaux) {
      this.AjoutDossM.disable();
      this.dossierM = true;
      this.AjoutDossM.patchValue({
        antecedentsMedicaux: dossier.antecedentsMedicaux,
        allergies: dossier.allergies,
        traitements: dossier.traitements,
        antecedentsFamiliaux: dossier.antecedentsFamiliaux,
      });
    }
  }
  isvalidate(field: string){
    const fcontrole = this.AjoutDossM.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }

}
