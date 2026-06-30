import {Component, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {MedecinService} from '../../../Services/medecins/medecin.service';

@Component({
  selector: 'app-admin-list-medecin',
  standalone:true,
  imports: [
    RouterLink
  ],
  templateUrl: './admin-list-medecin.component.html',
  styleUrl: './admin-list-medecin.component.css'
})
export class AdminListMedecinComponent implements  OnInit{
  medecins:any[] =[];
  constructor(private medecinsService: MedecinService, private router: Router) {
  }
  ngOnInit() {
    this.medecins = this.medecinsService.ObtTTMedecin();
  }

  Modifier(mailM:string) {
    this.router.navigateByUrl("/Admin/AdminModifierM/"+mailM);
  }

  Supprimer(id:string){
    this.medecinsService.SupprimerP(id);
    this.medecins = this.medecinsService.ObtTTMedecin();
  }
}
