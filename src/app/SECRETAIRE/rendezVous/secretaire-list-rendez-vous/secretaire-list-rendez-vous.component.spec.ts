import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretaireListRendezVousComponent } from './secretaire-list-rendez-vous.component';

describe('SecretaireListRendezVousComponent', () => {
  let component: SecretaireListRendezVousComponent;
  let fixture: ComponentFixture<SecretaireListRendezVousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretaireListRendezVousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretaireListRendezVousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
