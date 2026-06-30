import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretaireListPatientComponent } from './secretaire-list-patient.component';

describe('SecretaireListPatientComponent', () => {
  let component: SecretaireListPatientComponent;
  let fixture: ComponentFixture<SecretaireListPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretaireListPatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretaireListPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
