import {Component, OnInit} from '@angular/core';
import {PatientService} from '../../../Services/patients/patient.service';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-admin-list-patient',
  standalone:true,
  imports: [
    RouterLink
  ],
  templateUrl: './admin-list-patient.component.html',
  styleUrl: './admin-list-patient.component.css'
})
export class AdminListPatientComponent implements OnInit{
  patients:any[] =[];
  constructor(private patientService: PatientService, private router: Router) {
  }
  ngOnInit() {
    this.patients = this.patientService.ObtTTPatient();
  }


  Modifier(mailP:string) {
    this.router.navigateByUrl("/Admin/AdminModifierP/"+mailP);
  }

  Supprimer(id:string){
    this.patientService.SupprimerP(id);
    this.patients = this.patientService.ObtTTPatient();
  }
}
