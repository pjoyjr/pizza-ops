import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KitchenPage } from './kitchen-page';

describe('KitchenPage', () => {
  let component: KitchenPage;
  let fixture: ComponentFixture<KitchenPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitchenPage],
    }).compileComponents();

    fixture = TestBed.createComponent(KitchenPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
