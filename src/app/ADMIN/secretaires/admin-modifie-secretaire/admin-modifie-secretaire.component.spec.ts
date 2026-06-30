import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminModifieSecretaireComponent } from './admin-modifie-secretaire.component';

describe('AdminModifieSecretaireComponent', () => {
  let component: AdminModifieSecretaireComponent;
  let fixture: ComponentFixture<AdminModifieSecretaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminModifieSecretaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminModifieSecretaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
