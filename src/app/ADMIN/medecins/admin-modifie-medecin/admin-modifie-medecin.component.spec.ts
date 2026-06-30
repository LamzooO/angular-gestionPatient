import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminModifieMedecinComponent } from './admin-modifie-medecin.component';

describe('AdminModifieMedecinComponent', () => {
  let component: AdminModifieMedecinComponent;
  let fixture: ComponentFixture<AdminModifieMedecinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminModifieMedecinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminModifieMedecinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
