import {Component, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {PatientService} from '../../../Services/patients/patient.service';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';
import {MedecinService} from '../../../Services/medecins/medecin.service';

@Component({
  selector: 'app-secretaire-list-rendez-vous',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './secretaire-list-rendez-vous.component.html',
  styleUrl: './secretaire-list-rendez-vous.component.css'
})
export class SecretaireListRendezVousComponent implements OnInit{
  rendezVous:any[] =[];
  constructor(private patientSerivce: PatientService, private medecinService:MedecinService, private rendezVousService: RendezVousService, private router: Router) {
  }
  ngOnInit() {
    this.rendezVous = this.rendezVousService.ObtTTRendezVous();
  }

  RecupPrnmNomP(mailPatient:string ) :string{
    const patient = this.patientSerivce.recupPatientByMail(mailPatient);
    return patient.prenomNom;
  }

  RecupPrnmNomM(mailMedecin:string ) :string{
    const medecin = this.medecinService.recupMedecinByMail(mailMedecin);
    return medecin.prenom +" "+ medecin.nom;
  }
  Modifier(idRV:string) {
    this.router.navigateByUrl("/Secretaire/SecretaireModifierRV/"+idRV);
  }

  Supprimer(id:string){
    this.rendezVousService.SupprimerRV(id);
    this.rendezVous = this.rendezVousService.ObtTTRendezVous();
  }
}
