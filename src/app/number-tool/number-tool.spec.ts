import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberTool } from './number-tool';

describe('NumberTool', () => {
  let component: NumberTool;
  let fixture: ComponentFixture<NumberTool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberTool]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumberTool);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
