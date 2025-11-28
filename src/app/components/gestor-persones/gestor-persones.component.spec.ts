import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestorPersonesComponent } from './gestor-persones.component';

describe('GestorPersonasComponent', () => {
  let component: GestorPersonesComponent;
  let fixture: ComponentFixture<GestorPersonesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestorPersonesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestorPersonesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
