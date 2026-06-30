import {Component, OnInit} from '@angular/core';
import {PatientService} from '../../../Services/patients/patient.service';
import {MedecinService} from '../../../Services/medecins/medecin.service';
import {DossierMedicalService} from '../../../Services/dossierMedical/dossier-medical.service';
import {ConsultationService} from '../../../Services/consultation/consultation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {RendezVousService} from '../../../Services/rendezVous/rendez-vous.service';
import {OrdonnanceService } from '../../../Services/ordonnance/ordonnance.service';

@Component({
  selector: 'app-medecin-dossier-medical-patient',
  standalone:true,
  imports: [],
  templateUrl: './medecin-dossier-medical-patient.component.html',
  styleUrl: './medecin-dossier-medical-patient.component.css'
})
export class MedecinDossierMedicalPatientComponent implements  OnInit{
  dossierMedical: any = "";
  consultations: any = "";
  rvId: string = "";
  patient: any = "";
  rendezVous: any ="";
  idPatient: string ="";
  ordonnance: any = "";
  medecin: any = "";
  constructor(private patientService: PatientService, private rvService:RendezVousService,private medecinService: MedecinService, private dossierMedicalService: DossierMedicalService,
              private ordonnanceService: OrdonnanceService, private consultationService: ConsultationService, private router: Router, private route: ActivatedRoute)
  {}

  ngOnInit(): void {
    this.rvId = this.route.snapshot.params['idRV'];
    this.rendezVous = this.rvService.recupRvById(this.rvId);
    this.patient = this.patientService.recupPatientByMail(this.rendezVous.patient);
    this.idPatient = this.RecupIdPatient(this.rendezVous.patient)
    this.dossierMedical = this.dossierMedicalService.recupDossierMByIdPatient(this.idPatient);

    this.consultations = this.consultationService.recupConsultationByIdP(this.patient.id);
    if (this.consultations) {
      this.ordonnance = this.ordonnanceService.recupOrdonnanceByIdC(this.consultations.id);
    }
    this.medecin = this.medecinService.recupMedecinByMail(this.rendezVous.medecin);
  }
  DetailRV(idP: string) {
    this.router.navigateByUrl("/Medecin/MedecinDetailRV/"+idP);
  }
  ModifDossierMedical(idRV: string){
    this.router.navigateByUrl("/Medecin/MedecinModifDossierMedical/"+idRV);
  }
  RecupIdPatient(mailPatient:string ) :string{
    const patient = this.patientService.recupPatientByMail(mailPatient);
    return patient.id;
  }
}
