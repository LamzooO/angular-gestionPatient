import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedecinDossierMedicalPatientComponent } from './medecin-dossier-medical-patient.component';

describe('MedecinDossierMedicalPatientComponent', () => {
  let component: MedecinDossierMedicalPatientComponent;
  let fixture: ComponentFixture<MedecinDossierMedicalPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedecinDossierMedicalPatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedecinDossierMedicalPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
