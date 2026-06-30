import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminModifiePatientComponent } from './admin-modifie-patient.component';

describe('AdminModifiePatientComponent', () => {
  let component: AdminModifiePatientComponent;
  let fixture: ComponentFixture<AdminModifiePatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminModifiePatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminModifiePatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
