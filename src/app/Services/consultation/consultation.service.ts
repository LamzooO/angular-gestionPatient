import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  consultations: any[] = [];
  recupConsultationByIdP(idP:string){
    const TrouveConsultation = this.consultations.find(conslut => conslut.idPatient === idP);
    return TrouveConsultation;
  }

  recupConsultationByIdRv(idRv:string){
    const TrouveConsultation = this.consultations.find(conslut => conslut.idRendezVous === idRv);
    return TrouveConsultation;
  }

  Ajouter(c: any,idPatient:string){
    c.id = crypto.randomUUID().substring(0, 4);
    c.idPatient = idPatient;
    this.consultations.push(c);
    return c;
  }
}
