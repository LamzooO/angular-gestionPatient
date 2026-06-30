import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SecretaireService {
  secretaires:any[] = [];
  ObtTTSecretaire(){
    return this.secretaires;
  }
  Ajouter(s:any){
    s.id = crypto.randomUUID().substring(0, 4);
    this.secretaires.push(s);
  }
  recupSecretairesByMail(secretaireMail:string){
    const TrouveSecretaire = this.secretaires.find(secretaire => secretaire.mail === secretaireMail);
    return TrouveSecretaire;
  }
  SupprimerS(secretaireId:any){
    this.secretaires = this.secretaires.filter(secretaire => secretaire.id !== secretaireId);
  }
}
