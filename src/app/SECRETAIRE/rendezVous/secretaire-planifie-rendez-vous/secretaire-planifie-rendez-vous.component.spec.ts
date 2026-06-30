import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretairePlanifieRendezVousComponent } from './secretaire-planifie-rendez-vous.component';

describe('SecretairePlanifieRendezVousComponent', () => {
  let component: SecretairePlanifieRendezVousComponent;
  let fixture: ComponentFixture<SecretairePlanifieRendezVousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretairePlanifieRendezVousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecretairePlanifieRendezVousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
