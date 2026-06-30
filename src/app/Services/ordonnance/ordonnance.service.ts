import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrdonnanceService {
  ordonnances: any[] = [];
  recupOrdonnanceByIdC(idConsultation:string){
    const TrouveOrdonnance = this.ordonnances.find(consultation => consultation.idConsultation === idConsultation);
    return TrouveOrdonnance;
  }
  Ajouter(o: any, idC: string){
    o.id = crypto.randomUUID().substring(0, 4);
    o.idConsultation = idC;
    this.ordonnances.push(o);
  }
}
