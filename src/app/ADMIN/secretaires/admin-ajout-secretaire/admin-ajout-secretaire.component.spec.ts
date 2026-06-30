import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAjoutSecretaireComponent } from './admin-ajout-secretaire.component';

describe('AdminAjoutSecretaireComponent', () => {
  let component: AdminAjoutSecretaireComponent;
  let fixture: ComponentFixture<AdminAjoutSecretaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAjoutSecretaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAjoutSecretaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
