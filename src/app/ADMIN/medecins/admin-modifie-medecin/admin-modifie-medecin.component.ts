import {Component, OnInit} from '@angular/core';
import {LoginService} from '../../../Services/login/login.service';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {MedecinService} from '../../../Services/medecins/medecin.service';

@Component({
  selector: 'app-admin-modifie-medecin',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-modifie-medecin.component.html',
  styleUrl: './admin-modifie-medecin.component.css'
})
export class AdminModifieMedecinComponent implements OnInit{
  ModifM ;
  mailMedecin: string = "";
  constructor(private route: ActivatedRoute, private loginService:LoginService,  private fb: FormBuilder, private router:Router, private medecinService:MedecinService) {
    this.ModifM =  fb.group(
      {
        prenom :['', [Validators.required]],
        nom :['', [Validators.required]],
        specialite :['', [Validators.required]],
        mail :['', [Validators.required]],
        telephone :['', [Validators.required]],
      });
  }

  ngOnInit(): void {
    this.mailMedecin= this.route.snapshot.params['mailM'];
    this.chargerInfosM();
  }
  save(){
    this.medecinService.Ajouter(this.ModifM.value)

    this.loginService.AjouterUser({
      email: this.ModifM.value.mail,
      password: 'passer',
      role: 'Medecin'
    });
    this.router.navigateByUrl("Admin/AdminListM");
  }

  chargerInfosM(): void {
    const medecin = this.medecinService.recupMedecinByMail(this.mailMedecin);
    if (medecin.prenom && medecin.nom && medecin.specialite && medecin.mail && medecin.telephone) {
      this.ModifM.patchValue({
        prenom: medecin.prenom,
        nom: medecin.nom,
        specialite: medecin.specialite,
        mail: medecin.mail,
        telephone: medecin.telephone
      });
    }
  }
  isvalidate(field: string){
    const fcontrole = this.ModifM.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
