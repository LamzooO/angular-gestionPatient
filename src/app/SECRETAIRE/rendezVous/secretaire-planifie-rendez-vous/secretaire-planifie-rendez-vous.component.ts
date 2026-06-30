import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PatientService} from '../../../Services/patients/patient.service';
import {Router} from '@angular/router';
import {NgForOf} from '@angular/common';
import {MedecinService} from '../../../Services/medecins/medecin.service';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';

@Component({
  selector: 'app-secretaire-planifie-rendez-vous',
  standalone:true,
  imports: [ReactiveFormsModule, NgForOf],
  templateUrl: './secretaire-planifie-rendez-vous.component.html',
  styleUrl: './secretaire-planifie-rendez-vous.component.css'
})
export class SecretairePlanifieRendezVousComponent implements OnInit{
  AjoutF ;
  listPatient:any[] = [];
  listMedecin:any[] = [];
  constructor(private rdSerice:RendezVousService, private fb: FormBuilder, private patientService: PatientService, private medecinService:MedecinService ,private router:Router) {
    this.AjoutF =  fb.group(
      {
        patient :['', [Validators.required]],
        medecin :['', [Validators.required]],
        dateHeure :['', [Validators.required]],
        motif :['', [Validators.required]],
      });
  }
  ngOnInit() {
    this.listPatient = this.patientService.ObtTTPatient();
    this.listMedecin = this.medecinService.ObtTTMedecin();
  }

  save(){
    this.rdSerice.Ajouter(this.AjoutF.value)
    this.router.navigateByUrl("Secretaire/SecretaireListRV");
  }
  isvalidate(field: string){
    const fcontrole = this.AjoutF.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
