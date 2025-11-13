import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Invertir } from './invertir';

describe('Invertir', () => {
  let component: Invertir;
  let fixture: ComponentFixture<Invertir>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Invertir]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Invertir);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
