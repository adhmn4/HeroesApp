import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ActivatedRoute} from '@angular/router';
import {MDBBootstrapModule} from 'angular-bootstrap-md';

import {SharedModule} from '../../common/shared.module';
import {HeroProfileComponent} from './hero-profile.component';

describe('HeroProfileComponent', () => {
  let fixture: ComponentFixture<HeroProfileComponent>;

  const open = async (id: string) => {
    await TestBed.configureTestingModule({
      declarations: [HeroProfileComponent],
      imports: [MDBBootstrapModule.forRoot(), SharedModule],
      providers: [{provide: ActivatedRoute, useValue: {snapshot: {params: {id}}}}]
    }).compileComponents();

    fixture = TestBed.createComponent(HeroProfileComponent);
    fixture.detectChanges();
  };

  it('should show the hero', async () => {
    await open('100024');
    expect(fixture.nativeElement.querySelector('h4').textContent).toContain('Richard Stallman');
  });

  it('should show the no data picture for an unknown hero', async () => {
    await open('1');
    expect(fixture.nativeElement.querySelector('h4')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-no-data')).not.toBeNull();
  });
});
