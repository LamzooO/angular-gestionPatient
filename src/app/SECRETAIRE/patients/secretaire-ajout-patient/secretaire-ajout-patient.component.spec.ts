import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretaireAjoutPatientComponent } from './secretaire-ajout-patient.component';

describe('SecretaireAjoutPatientComponent', () => {
  let component: SecretaireAjoutPatientComponent;
  let fixture: ComponentFixture<SecretaireAjoutPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretaireAjoutPatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretaireAjoutPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
