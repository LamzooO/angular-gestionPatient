import {Component, OnInit} from '@angular/core';
import {PatientService} from '../../../Services/patients/patient.service';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-secretaire-list-patient',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './secretaire-list-patient.component.html',
  styleUrl: './secretaire-list-patient.component.css'
})
export class SecretaireListPatientComponent implements  OnInit{
  patients:any[] =[];
  id:string = "";
  constructor(private patientService: PatientService, private router: Router) {
  }
  ngOnInit() {
    this.patients = this.patientService.ObtTTPatient();
  }

  DossMedical(idP: string) {
    this.router.navigateByUrl("/Secretaire/SecretaireDossierMedical/"+idP);
  }

  Modifier(mailP:string) {
    this.router.navigateByUrl("/Secretaire/SecretaireModifierP/"+mailP);
  }

  Supprimer(id:string){
    this.patientService.SupprimerP(id);
    this.patients = this.patientService.ObtTTPatient();
  }
}
