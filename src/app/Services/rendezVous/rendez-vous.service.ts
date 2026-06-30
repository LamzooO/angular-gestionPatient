import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RendezVousService {
  rendezVous:any[] = [];
  ObtTTRendezVous(){
    return this.rendezVous;
  }
  Ajouter(rv:any){
    rv.id = crypto.randomUUID().substring(0, 4);
    rv.statut = "En attente";
    this.rendezVous.push(rv);
  }
  recupRvById(rendezVsId:string){
    const TrouveRV = this.rendezVous.find(rendezV => rendezV.id === rendezVsId);
    return TrouveRV;
  }


  SupprimerRV(rendezVsId:any){
    this.rendezVous = this.rendezVous.filter(rendezVous => rendezVous.id !== rendezVsId);
  }
}
