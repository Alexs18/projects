import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraTimes } from './extra-times';

describe('ExtraTimes', () => {
  let component: ExtraTimes;
  let fixture: ComponentFixture<ExtraTimes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExtraTimes],
    }).compileComponents();

    fixture = TestBed.createComponent(ExtraTimes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
