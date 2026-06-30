import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {SecretaireService} from '../../../Services/secretaires/secretaire.service';
import {LoginService} from '../../../Services/login/login.service';

@Component({
  selector: 'app-admin-modifie-secretaire',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-modifie-secretaire.component.html',
  styleUrl: './admin-modifie-secretaire.component.css'
})
export class AdminModifieSecretaireComponent implements OnInit{
  ModifS ;
  mailSecretaire: string = "";
  constructor(private fb: FormBuilder, private router:Router, private secretaireService: SecretaireService, private loginService:LoginService, private route:ActivatedRoute) {
    this.ModifS =  fb.group(
      {
        prenom :['', [Validators.required]],
        nom :['', [Validators.required]],
        mail :['', [Validators.required]],
        telephone :['', [Validators.required]],
      });
  }
  ngOnInit(): void {
    this.mailSecretaire= this.route.snapshot.params['mailS'];
    this.chargerInfosS();
  }

  save(){
    this.secretaireService.Ajouter(this.ModifS.value)

    this.loginService.AjouterUser({
      email: this.ModifS.value.mail,
      password: 'passer',
      role: 'Secretaire'
    });
    this.router.navigateByUrl("Admin/AdminListS");
  }

  chargerInfosS(): void {
    const secretaire = this.secretaireService.recupSecretairesByMail(this.mailSecretaire);
    if (secretaire.prenom && secretaire.nom && secretaire.mail && secretaire.telephone) {
      this.ModifS.patchValue({
        prenom: secretaire.prenom,
        nom: secretaire.nom,
        mail: secretaire.mail,
        telephone: secretaire.telephone
      });
    }
  }

  isvalidate(field: string){
    const fcontrole = this.ModifS.get(field);
    return fcontrole?.invalid && fcontrole?.touched
  }
}
