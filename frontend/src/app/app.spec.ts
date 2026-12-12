import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the router outlet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).not.toBeNull();
  });

  it('should redirect the root URL to the POS workstation', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/pos');
    expect(compiled.querySelector('app-pos-page')).not.toBeNull();
  });

  it('should render the kitchen without manager navigation', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/kitchen');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/kitchen');
    expect(compiled.querySelector('app-kitchen-page')).not.toBeNull();
    expect(compiled.querySelector('.manager-sidebar')).toBeNull();
  });

  it('should display manager navigation only in the manager workstation', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/manager');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/manager');
    expect(compiled.querySelector('app-manager-layout')).not.toBeNull();
    expect(compiled.querySelector('app-manager-page')).not.toBeNull();
    expect(compiled.querySelector('.manager-sidebar')).not.toBeNull();
    await router.navigateByUrl('/pos');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/pos');
    expect(compiled.querySelector('app-pos-page')).not.toBeNull();
    expect(compiled.querySelector('.manager-sidebar')).toBeNull();
  });
});
