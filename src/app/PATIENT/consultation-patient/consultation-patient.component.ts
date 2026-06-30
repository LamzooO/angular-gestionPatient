import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MedecinService } from '../../Services/medecins/medecin.service';
import { RendezVousService } from '../../Services/rendezVous/rendez-vous.service';
import { ConsultationService } from '../../Services/consultation/consultation.service';
import { OrdonnanceService } from '../../Services/ordonnance/ordonnance.service';

@Component({
  selector: 'app-consultation-patient',
  standalone:true,
  imports: [],
  templateUrl: './consultation-patient.component.html',
  styleUrl: './consultation-patient.component.css'
})
export class ConsultationPatientComponent implements OnInit{
  idRv: string = "";
  rendezVous: any;
  consultation:any;
  ordonnance: any;

  constructor(private route:ActivatedRoute, private consultationService:ConsultationService, private rendezVousService: RendezVousService, private ordonnanceService: OrdonnanceService) {
  }
  ngOnInit(): void {
    this.idRv = this.route.snapshot.params['idRV'];
    this.rendezVous = this.rendezVousService.recupRvById(this.idRv);
    this.consultation = this.consultationService.recupConsultationByIdRv(this.idRv);
    this.ordonnance = this.ordonnanceService.recupOrdonnanceByIdC(this.consultation.id);
  }
  
  
}
