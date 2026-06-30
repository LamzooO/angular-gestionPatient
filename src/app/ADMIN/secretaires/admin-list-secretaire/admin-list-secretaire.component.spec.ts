import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminListSecretaireComponent } from './admin-list-secretaire.component';

describe('AdminListSecretaireComponent', () => {
  let component: AdminListSecretaireComponent;
  let fixture: ComponentFixture<AdminListSecretaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminListSecretaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminListSecretaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
