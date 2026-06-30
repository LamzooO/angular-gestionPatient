import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAjoutMedecinComponent } from './admin-ajout-medecin.component';

describe('AdminAjoutMedecinComponent', () => {
  let component: AdminAjoutMedecinComponent;
  let fixture: ComponentFixture<AdminAjoutMedecinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAjoutMedecinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAjoutMedecinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
