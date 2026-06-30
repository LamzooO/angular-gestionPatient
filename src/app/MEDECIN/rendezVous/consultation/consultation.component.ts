import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ConsultationService} from '../../../Services/consultation/consultation.service';
import { OrdonnanceService } from '../../../Services/ordonnance/ordonnance.service';
import { MedecinService } from '../../../Services/medecins/medecin.service';
import { PatientService } from '../../../Services/patients/patient.service';
import { RendezVousService } from '../../../Services/rendezVous/rendez-vous.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './consultation.component.html',
  styleUrl: './consultation.component.css'
})
export class ConsultationComponent implements OnInit{
  AjoutF ;
  idRv: string = "";
  rendezVous: any;
  mailPatient: string = "";
  mailMedecin: string = "";
  PrnmNMedecin: string = "";
  PrnmNPatient: string = "";
  Patient: any;
  consultationAj: any;
  idConsultation: string = "";
  consultation: boolean = false;

  constructor(private fb: FormBuilder, private router:Router,private patientService:PatientService, private medecinService:MedecinService, private consultationService:ConsultationService, private ordonnanceService:OrdonnanceService,private rendezVousService:RendezVousService, private route: ActivatedRoute) {
    this.AjoutF =  fb.group(
      {
        patient :['', [Validators.required]],
        medecin :['', [Validators.required]],
        dateConsultation :['', [Validators.required]],
        compteRendu :['', [Validators.required]],
        diagnostic :['', [Validators.required]],
        medicaments :[''],
        posologie :[''],
        duree :[''],
      });
  }

  ngOnInit(): void {
    this.idRv = this.route.snapshot.params['idRV'];
    this.rendezVous = this.rendezVousService.recupRvById(this.idRv);
    this.Patient = this.patientService.recupPatientByMail(this.rendezVous.patient);
    this.mailPatient = this.rendezVous.patient;
    this.mailMedecin = this.rendezVous.medecin;
    this.PrnmNPatient = this.RecupPrnmNomP(this.mailPatient);
    this.PrnmNMedecin = this.RecupPrnmNomM(this.mailMedecin);

    const sounekeConsEx = this.consultationService.recupConsultationByIdP(this.Patient.id);
    console.log("sounekeConsEx : ",sounekeConsEx);
    if (sounekeConsEx) {
      this.consultation = true;
      this.AjoutF.disable();
      const ordonnance = this.ordonnanceService.recupOrdonnanceByIdC(sounekeConsEx.id);

      this.AjoutF.patchValue({
        patient: this.PrnmNPatient,
        medecin: this.PrnmNMedecin,
        dateConsultation: sounekeConsEx.dateConsultation,
        compteRendu: sounekeConsEx.compteRendu,
        diagnostic: sounekeConsEx.diagnostic,
        medicaments: ordonnance.medicaments,
        posologie: ordonnance.posologie,
        duree: ordonnance.duree,
      });
     
    }else{
      this.AjoutF.patchValue({
      patient: this.PrnmNPatient,
      medecin: this.PrnmNMedecin,
      dateConsultation: new Date().toLocaleString(),
    });
    console.log("Patient : ",this.Patient.id);
    console.log("Prenom Nom Patient : ",this.PrnmNPatient);
    console.log("Prenom Nom Medecin : ",this.PrnmNMedecin);
  }
  }


  RecupPrnmNomP(mailP:string ) :string{
    const patient = this.patientService.recupPatientByMail(mailP);
    return patient.prenomNom;
  }
  RecupPrnmNomM(mailM:string ) :string{
    const medecin = this.medecinService.recupMedecinByMail(mailM);
    return medecin.prenom +" "+ medecin.nom;
  }

  save(){
    const donneesConsult = {
      idRendezVous: this.idRv,
      patient: this.AjoutF.value.patient,
      medecin: this.AjoutF.value.medecin,
      dateConsultation: this.AjoutF.value.dateConsultation,
      compteRendu: this.AjoutF.value.compteRendu,
      diagnostic: this.AjoutF.value.diagnostic
    };

     this.consultationAj = this.consultationService.Ajouter(donneesConsult, this.Patient.id);
     this.idConsultation = this.consultationAj.id;
    console.log("idConsultation : ",this.idConsultation);
    console.log("consultationAj : ",this.consultationService.consultations);
    const DonneesOrdo = {
      medicaments: this.AjoutF.value.medicaments,
      posologie: this.AjoutF.value.posologie,
      duree: this.AjoutF.value.duree
    };

    if (DonneesOrdo.medicaments || DonneesOrdo.posologie || DonneesOrdo.duree) {
      this.ordonnanceService.Ajouter(DonneesOrdo, this.idConsultation);
    }
    console.log("ordonnance : ",this.ordonnanceService.ordonnances);
    this.router.navigateByUrl("Medecin/MedecinListRV");

  }
  
  isvalidate(field: string){
    const fcontrole = this.AjoutF.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
