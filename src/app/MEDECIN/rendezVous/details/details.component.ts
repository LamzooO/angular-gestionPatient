import {Component, OnInit} from '@angular/core';
import {PatientService} from '../../../Services/patients/patient.service';
import {MedecinService} from '../../../Services/medecins/medecin.service';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { ConsultationService } from '../../../Services/consultation/consultation.service';
import { OrdonnanceService } from '../../../Services/ordonnance/ordonnance.service';

@Component({
  selector: 'app-details',
  standalone:true,
  imports: [ RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit{
  rvId: string = "";
  rendezVous: any ;
  patient: any = "";
  medecin: any = "";
  consultation: any = "";
  ordonnance: any = "";

  constructor(private patientSerivce: PatientService,private ordonnanceService:OrdonnanceService, private consultationService:ConsultationService, private medecinService:MedecinService, private rendezVousService: RendezVousService, private router: Router, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.rvId = this.route.snapshot.params['idRV'];
    this.rendezVous = this.rendezVousService.recupRvById(this.rvId);
    this.patient = this.patientSerivce.recupPatientByMail(this.rendezVous.patient);
    this.medecin = this.medecinService.recupMedecinByMail(this.rendezVous.medecin);
    
    this.consultation = this.consultationService.recupConsultationByIdRv(this.rvId);

    if (this.consultation) {
      this.ordonnance = this.ordonnanceService.recupOrdonnanceByIdC(this.consultation.id);
    }
  }

  voirDossierMedical(idRV:string) {
    this.router.navigateByUrl("/Medecin/MedecinDossierMedical/"+idRV);
  }
  DemarreCons(idRV: string) {
    this.router.navigateByUrl("/Medecin/MedecinConsultation/"+idRV);
  }

  Supprimer(id:string){
    this.rendezVousService.SupprimerRV(id);
    this.router.navigateByUrl("/Medecin/MedecinListRV");

  }
}
