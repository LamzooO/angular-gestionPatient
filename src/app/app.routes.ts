import { Routes } from '@angular/router';

import {AccueilSecretaireComponent} from './SECRETAIRE/accueil-secretaire/accueil-secretaire.component';
import {SecretaireListPatientComponent} from './SECRETAIRE/patients/secretaire-list-patient/secretaire-list-patient.component';
import {SecretaireAjoutPatientComponent} from './SECRETAIRE/patients/secretaire-ajout-patient/secretaire-ajout-patient.component';

import {AccueilAdminComponent} from './ADMIN/accueil-admin/accueil-admin.component';
import {AdminListPatientComponent} from './ADMIN/patients/admin-list-patient/admin-list-patient.component';
import {AdminAjoutPatientComponent} from './ADMIN/patients/admin-ajout-patient/admin-ajout-patient.component';
import {AdminListMedecinComponent} from './ADMIN/medecins/admin-list-medecin/admin-list-medecin.component';
import {AdminAjoutMedecinComponent} from './ADMIN/medecins/admin-ajout-medecin/admin-ajout-medecin.component';
import {AdminListSecretaireComponent} from './ADMIN/secretaires/admin-list-secretaire/admin-list-secretaire.component';
import {AdminAjoutSecretaireComponent} from './ADMIN/secretaires/admin-ajout-secretaire/admin-ajout-secretaire.component';

import {SecretaireListRendezVousComponent} from './SECRETAIRE/rendezVous/secretaire-list-rendez-vous/secretaire-list-rendez-vous.component';
import {SecretairePlanifieRendezVousComponent} from './SECRETAIRE/rendezVous/secretaire-planifie-rendez-vous/secretaire-planifie-rendez-vous.component';

import {GuardService} from './Guard/guard.service';
import {LoginPageComponent} from './login-page/login-page.component';
import {PageAdminComponent} from './page-admin/page-admin.component';
import {PageSecretaireComponent} from './page-secretaire/page-secretaire.component';
import {PageMedecinComponent} from './page-medecin/page-medecin.component';
import {AccueilMedecinComponent} from './MEDECIN/accueil-medecin/accueil-medecin.component';
import {MesRendezVousComponent} from './MEDECIN/rendezVous/mes-rendez-vous/mes-rendez-vous.component';
import {DetailsComponent} from './MEDECIN/rendezVous/details/details.component';
import {AjoutDossierMedicalComponent} from './Components/dossierMedicals/ajout-dossier-medical/ajout-dossier-medical.component';
import {MedecinDossierMedicalPatientComponent} from './MEDECIN/rendezVous/medecin-dossier-medical-patient/medecin-dossier-medical-patient.component';
import {MedecinModifieDossierMedicalPatientComponent} from './MEDECIN/rendezVous/medecin-modifie-dossier-medical-patient/medecin-modifie-dossier-medical-patient.component';
import {AdminModifieMedecinComponent} from './ADMIN/medecins/admin-modifie-medecin/admin-modifie-medecin.component';
import {AdminModifiePatientComponent} from './ADMIN/patients/admin-modifie-patient/admin-modifie-patient.component';
import {AdminModifieSecretaireComponent} from './ADMIN/secretaires/admin-modifie-secretaire/admin-modifie-secretaire.component';
import {SecretaireModifiePatientComponent} from './SECRETAIRE/patients/secretaire-modifie-patient/secretaire-modifie-patient.component';
import {SecretaireModifieRendezVousComponent} from './SECRETAIRE/rendezVous/secretaire-modifie-rendez-vous/secretaire-modifie-rendez-vous.component';
import { ConsultationComponent } from './MEDECIN/rendezVous/consultation/consultation.component';
import { PagePatientComponent } from './page-patient/page-patient.component';
import { AccueilPatientComponent } from './PATIENT/accueil-patient/accueil-patient.component';
import { RendezVousPatientComponent } from './PATIENT/rendez-vous-patient/rendez-vous-patient.component';
import { DossierMedicalComponent } from './PATIENT/dossier-medical/dossier-medical.component';
import { ConsultationPatientComponent } from './PATIENT/consultation-patient/consultation-patient.component';

export const routes: Routes = [
 { path: '', component: LoginPageComponent},

  //POUR ADMIN
  {path: 'Admin', component: PageAdminComponent, canActivate: [GuardService],
    children: [
  { path: 'AdminAccueil', component: AccueilAdminComponent},
  { path: 'AdminListP', component: AdminListPatientComponent},
  { path: 'AdminAjoutP', component: AdminAjoutPatientComponent},
  { path: 'AdminAjoutDossM', component: AjoutDossierMedicalComponent},

  { path: 'AdminListM', component: AdminListMedecinComponent},
  { path: 'AdminAjoutM', component: AdminAjoutMedecinComponent},


  { path: 'AdminListS', component: AdminListSecretaireComponent},
  { path: 'AdminAjoutS', component: AdminAjoutSecretaireComponent},

  { path: 'AdminModifierM/:mailM', component: AdminModifieMedecinComponent},
  { path: 'AdminModifierP/:mailP', component: AdminModifiePatientComponent},
  { path: 'AdminModifierS/:mailS', component: AdminModifieSecretaireComponent},
]},


  //POUR MEDECIN
  {path: 'Medecin', component: PageMedecinComponent, canActivate:[GuardService],
   children: [
  { path: 'MedecinAccueil', component: AccueilMedecinComponent},
  { path: 'MedecinListRV', component: MesRendezVousComponent},
  { path: 'MedecinDetailRV/:idRV', component: DetailsComponent},
  { path: 'MedecinDossierMedical/:idRV', component: MedecinDossierMedicalPatientComponent},
  { path: 'MedecinConsultation/:idRV', component: ConsultationComponent},
  { path: 'MedecinModifDossierMedical/:idRV', component: MedecinModifieDossierMedicalPatientComponent},
   ]},

  //POUR SECRETAIRE
  {path: 'Secretaire', component: PageSecretaireComponent, canActivate: [GuardService],
    children: [
  { path: 'SecretaireAccueil', component: AccueilSecretaireComponent},
  { path: 'SecretaireListP', component: SecretaireListPatientComponent},
  { path: 'SecretaireAjoutP', component: SecretaireAjoutPatientComponent},
  { path: 'SecretaireListRV', component: SecretaireListRendezVousComponent},
  { path: 'SecretairePlanifiRV', component: SecretairePlanifieRendezVousComponent},
  { path: 'SecretaireDossierMedical/:idP', component: AjoutDossierMedicalComponent},
  { path: 'SecretaireModifierP/:mailP', component: SecretaireModifiePatientComponent},
  { path: 'SecretaireModifierRV/:idRV', component: SecretaireModifieRendezVousComponent},
    ]},

  //POUR PATIENT
  {path: 'Patient', component: PagePatientComponent, canActivate:[GuardService],
    children: [
   { path: 'PatientAccueil', component: AccueilPatientComponent},
   { path: 'PatientListRV', component: RendezVousPatientComponent},
   { path: 'PatientConsultation/:idRV', component: ConsultationPatientComponent},
   { path: 'PatientDossierMedical', component: DossierMedicalComponent},
    ]},
];


