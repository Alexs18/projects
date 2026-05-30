import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalazyVulnerabilities } from './analazy-vulnerabilities';

describe('AnalazyVulnerabilities', () => {
  let component: AnalazyVulnerabilities;
  let fixture: ComponentFixture<AnalazyVulnerabilities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalazyVulnerabilities],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalazyVulnerabilities);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
