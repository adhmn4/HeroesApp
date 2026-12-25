import {ComponentFixture, TestBed} from '@angular/core/testing';
import {FormsModule} from '@angular/forms';
import {provideNoopAnimations} from '@angular/platform-browser/animations';
import {provideRouter, RouterModule} from '@angular/router';
import {MDBBootstrapModule} from 'angular-bootstrap-md';

import {SharedModule} from '../../common/shared.module';
import {HeroesListComponent} from './heroes-list.component';

describe('HeroesListComponent', () => {
  let component: HeroesListComponent;
  let fixture: ComponentFixture<HeroesListComponent>;

  const names = () => Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('tbody th')).map(cell => cell.textContent.trim());

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeroesListComponent],
      imports: [FormsModule, RouterModule, MDBBootstrapModule.forRoot(), SharedModule],
      providers: [provideRouter([]), provideNoopAnimations()]
    }).compileComponents();

    fixture = TestBed.createComponent(HeroesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should show the first five of six heroes', () => {
    expect(component.elements.length).toBe(6);
    expect(names().length).toBe(5);
    expect(names()[0]).toBe('MR. ROBOT');
  });

  it('should filter by the search text and restore the list', () => {
    component.searchText = 'Ahmed';
    component.searchItems();
    fixture.detectChanges();
    expect(names()).toEqual(['MR. Ahmed']);

    component.searchText = '';
    component.searchItems();
    fixture.detectChanges();
    expect(names().length).toBe(5);
  });

  it('should sort by name or by power', () => {
    component.onSortChange();
    fixture.detectChanges();
    expect(names()[0]).toBe('MR. Ahmed');

    component.sortFlag = false;
    component.onSortChange();
    fixture.detectChanges();
    expect(names()[2]).toBe('Richard Stallman');
  });

  it('should save the rating that was clicked', () => {
    fixture.nativeElement.querySelector('tbody tr .star').click();
    expect(component.elements[0].rate).toBe(1);
  });
});
