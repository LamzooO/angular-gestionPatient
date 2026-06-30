import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {PatientService} from '../../../Services/patients/patient.service';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';
import {LoginService} from '../../../Services/login/login.service';

@Component({
  selector: 'app-mes-rendez-vous',
  standalone:true,
  imports: [],
  templateUrl: './mes-rendez-vous.component.html',
  styleUrl: './mes-rendez-vous.component.css'
})
export class MesRendezVousComponent implements OnInit{
  MesrendezVous:any[] =[];

  constructor(private loginService:LoginService, private patientSerivce: PatientService, private rendezVousService: RendezVousService, private router: Router) {
  }
  ngOnInit() {
    const medecinMail = this.loginService.RecupMailUserConn();
    this.MesrendezVous = this.rendezVousService.ObtTTRendezVous().filter(rv => rv.medecin === medecinMail);
    //console.log("rv planifier :",this.MesrendezVous);
  }
  RecupPrnmNomP(mailPatient:string ) :string{
    const patient = this.patientSerivce.recupPatientByMail(mailPatient);
    return patient.prenomNom;
  }

  Supprimer(id:string){
    this.rendezVousService.SupprimerRV(id);
    this.MesrendezVous = this.rendezVousService.ObtTTRendezVous();
  }

  voirDetails(idRV: string) {
    this.router.navigateByUrl("/Medecin/MedecinDetailRV/"+idRV);
  }
  DemarreCons(idRV: string) {
    this.router.navigateByUrl("/Medecin/MedecinConsultation/"+idRV);
  }
}
