import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  patients:any[] = [];
  ObtTTPatient(){
    return this.patients;
  }
  Ajouter(p:any){
    p.id = crypto.randomUUID().substring(0, 4);
    this.patients.push(p);
  }
  recupPatientByMail(patientMail:string){
    const TrouvePatientMail = this.patients.find(patient => patient.mail === patientMail);
    return TrouvePatientMail;
  }

  SupprimerP(patientId:any){
    this.patients = this.patients.filter(patient => patient.id !== patientId);
  }
}
