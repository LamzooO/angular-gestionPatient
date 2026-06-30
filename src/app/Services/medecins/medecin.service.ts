import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  medecins:any[] = [];
  ObtTTMedecin(){
    return this.medecins;
  }
  Ajouter(m:any){
    m.id = crypto.randomUUID().substring(0, 4);
    this.medecins.push(m);
  }
  recupMedecinByMail(medecinMail:string){
    const TrouveMedecinMail = this.medecins.find(medecin => medecin.mail === medecinMail);
    return TrouveMedecinMail;
  }
  SupprimerP(medecinId:any){
    this.medecins = this.medecins.filter(medecin => medecin.id !== medecinId);
  }
}
