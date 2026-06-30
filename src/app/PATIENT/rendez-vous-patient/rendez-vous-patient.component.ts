import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoginService } from '../../Services/login/login.service';
import { RendezVousService } from '../../Services/rendezVous/rendez-vous.service';
import { MedecinService } from '../../Services/medecins/medecin.service';


@Component({
  selector: 'app-rendez-vous-patient',
  standalone:true,
  imports: [],
  templateUrl: './rendez-vous-patient.component.html',
  styleUrl: './rendez-vous-patient.component.css'
})
export class RendezVousPatientComponent implements OnInit{
  MesrendezVous:any[] =[];

  constructor(private route:ActivatedRoute, private loginService:LoginService, private medecinSerivce: MedecinService, private rendezVousService: RendezVousService, private router: Router) {
  }
  ngOnInit(): void {
    const patientMail = this.loginService.RecupMailUserConn();
    this.MesrendezVous =  this.rendezVousService.ObtTTRendezVous().filter(rv => rv.patient === patientMail);
  }

  RecupPrnmNomM(mailMedecin:string ) :string{
    const medecin = this.medecinSerivce.recupMedecinByMail(mailMedecin);
    return medecin.prenom +" "+ medecin.nom +" ("+ medecin.specialite +")";
  }

  voirDetails(idRV: string) {
    this.router.navigateByUrl("/Patient/PatientConsultation/"+idRV);
  }
}
