import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageSecretaireComponent } from './page-secretaire.component';

describe('PageSecretaireComponent', () => {
  let component: PageSecretaireComponent;
  let fixture: ComponentFixture<PageSecretaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSecretaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageSecretaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
