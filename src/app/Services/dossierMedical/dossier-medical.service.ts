import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DossierMedicalService {
  dossierMedical: any[] = [];
  recupDossierMByIdPatient(idPatient:string){
    const TrouveDossier = this.dossierMedical.find(dossier => dossier.idPatient === idPatient);
    return TrouveDossier;
  }


  Ajouter(d:any, idP: string){
    d.id = crypto.randomUUID().substring(0, 4);
    d.idPatient = idP;
    this.dossierMedical.push(d);
    //console.log("tabbbb :", this.dossierMedical);

  }

}
