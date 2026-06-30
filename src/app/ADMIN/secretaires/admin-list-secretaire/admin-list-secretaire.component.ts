import {Component, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {SecretaireService} from '../../../Services/secretaires/secretaire.service';

@Component({
  selector: 'app-admin-list-secretaire',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './admin-list-secretaire.component.html',
  styleUrl: './admin-list-secretaire.component.css'
})
export class AdminListSecretaireComponent implements OnInit{
  secretaires:any[] =[];
  id:string = "";
  constructor(private secretaireService: SecretaireService, private router: Router) {
  }
  ngOnInit() {
    this.secretaires = this.secretaireService.ObtTTSecretaire();
  }

  Modifier(mailS:string) {
    this.router.navigateByUrl("Admin/AdminModifierS/"+mailS);
  }

  Supprimer(id:string){
    this.secretaireService.SupprimerS(id);
    this.secretaires = this.secretaireService.ObtTTSecretaire();
  }
}
