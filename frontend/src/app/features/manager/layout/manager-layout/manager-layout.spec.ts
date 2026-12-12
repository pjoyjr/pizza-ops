import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerLayout } from './manager-layout';

describe('ManagerLayout', () => {
  let component: ManagerLayout;
  let fixture: ComponentFixture<ManagerLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerLayout],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
