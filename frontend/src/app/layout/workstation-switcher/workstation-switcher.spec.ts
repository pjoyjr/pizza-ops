import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WorkstationSwitcher } from './workstation-switcher';

describe('WorkstationSwitcher', () => {
  let component: WorkstationSwitcher;
  let fixture: ComponentFixture<WorkstationSwitcher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkstationSwitcher],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(WorkstationSwitcher);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});