import {Component, OnInit} from '@angular/core';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PatientService} from '../../../Services/patients/patient.service';
import {MedecinService} from '../../../Services/medecins/medecin.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-secretaire-modifie-rendez-vous',
  standalone:true,
  imports: [ReactiveFormsModule, NgForOf],
  templateUrl: './secretaire-modifie-rendez-vous.component.html',
  styleUrl: './secretaire-modifie-rendez-vous.component.css'
})
export class SecretaireModifieRendezVousComponent implements OnInit{
  ModifRV ;
  listPatient:any[] = [];
  listMedecin:any[] = [];
  idRendezVous: string = "";

  constructor(private rvSerice:RendezVousService, private fb: FormBuilder, private patientService: PatientService, private medecinService:MedecinService ,private router:Router, private route:ActivatedRoute) {
    this.ModifRV =  fb.group(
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
    this.idRendezVous= this.route.snapshot.params['idRV'];
    this.chargerInfosRV();
  }

  save(){
    this.rvSerice.Ajouter(this.ModifRV.value)
    this.router.navigateByUrl("Secretaire/SecretaireListRV");
  }
  chargerInfosRV(): void {
    const rendezVous = this.rvSerice.recupRvById(this.idRendezVous);
    if (rendezVous.patient && rendezVous.medecin && rendezVous.dateHeure && rendezVous.motif) {
      this.ModifRV.patchValue({
        patient: rendezVous.patient,
        medecin: rendezVous.medecin,
        dateHeure: rendezVous.dateHeure,
        motif: rendezVous.motif,
      });
    }
  }

  isvalidate(field: string){
    const fcontrole = this.ModifRV.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
