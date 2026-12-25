import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';

import {AppComponent} from './app.component';
import {AppModule} from './app.module';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;

  const text = () => fixture.nativeElement.textContent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [AppModule]}).compileComponents();
    fixture = TestBed.createComponent(AppComponent);
    router = TestBed.inject(Router);
  });

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.componentInstance.title).toEqual('Heroes App');
  });

  it('should open every screen', async () => {
    await router.navigateByUrl('/');
    fixture.detectChanges();
    expect(text()).toContain('Welcome to our heroes app.');

    await router.navigateByUrl('/heroes');
    fixture.detectChanges();
    expect(text()).toContain('Tim Bernners-Lee');

    await router.navigateByUrl('/hero/100027');
    fixture.detectChanges();
    expect(text()).toContain('The director of HR Department');
  });
});
