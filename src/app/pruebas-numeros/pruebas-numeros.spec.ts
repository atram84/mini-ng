import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PruebasNumeros } from './pruebas-numeros';

describe('PruebasNumeros', () => {
  let component: PruebasNumeros;
  let fixture: ComponentFixture<PruebasNumeros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PruebasNumeros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PruebasNumeros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
