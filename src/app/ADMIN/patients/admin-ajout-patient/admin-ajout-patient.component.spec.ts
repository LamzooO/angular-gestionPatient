import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAjoutPatientComponent } from './admin-ajout-patient.component';

describe('AdminAjoutPatientComponent', () => {
  let component: AdminAjoutPatientComponent;
  let fixture: ComponentFixture<AdminAjoutPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAjoutPatientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAjoutPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
