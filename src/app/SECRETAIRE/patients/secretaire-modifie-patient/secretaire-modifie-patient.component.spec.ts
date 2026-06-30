import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretaireModifiePatientComponent } from './secretaire-modifie-patient.component';

describe('SecretaireModifiePatientComponent', () => {
  let component: SecretaireModifiePatientComponent;
  let fixture: ComponentFixture<SecretaireModifiePatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretaireModifiePatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretaireModifiePatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
