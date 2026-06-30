import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretaireModifieRendezVousComponent } from './secretaire-modifie-rendez-vous.component';

describe('SecretaireModifieRendezVousComponent', () => {
  let component: SecretaireModifieRendezVousComponent;
  let fixture: ComponentFixture<SecretaireModifieRendezVousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretaireModifieRendezVousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretaireModifieRendezVousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
