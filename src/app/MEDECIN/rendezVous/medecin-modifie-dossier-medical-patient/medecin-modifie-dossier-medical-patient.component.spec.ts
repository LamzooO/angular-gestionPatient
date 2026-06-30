import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedecinModifieDossierMedicalPatientComponent } from './medecin-modifie-dossier-medical-patient.component';

describe('MedecinModifieDossierMedicalPatientComponent', () => {
  let component: MedecinModifieDossierMedicalPatientComponent;
  let fixture: ComponentFixture<MedecinModifieDossierMedicalPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedecinModifieDossierMedicalPatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedecinModifieDossierMedicalPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
