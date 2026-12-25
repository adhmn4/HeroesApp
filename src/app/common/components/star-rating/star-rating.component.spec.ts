import {ComponentFixture, TestBed} from '@angular/core/testing';

import {StarRatingChange, StarRatingComponent} from './star-rating.component';

describe('StarRatingComponent', () => {
  let fixture: ComponentFixture<StarRatingComponent>;

  const stars = () => Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.star'));
  const lit = () => stars().filter(star => star.classList.contains('on')).length;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StarRatingComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StarRatingComponent);
    fixture.componentRef.setInput('value', 2);
    fixture.detectChanges();
  });

  it('should light as many of the five stars as the value', () => {
    expect(stars().length).toBe(5);
    expect(lit()).toBe(2);
  });

  it('should preview the rating on hover and restore it on leave', () => {
    stars()[3].dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(lit()).toBe(4);

    stars()[3].parentElement.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(lit()).toBe(2);
  });

  it('should emit the old and new value on click', () => {
    let change: StarRatingChange;
    fixture.componentInstance.rate.subscribe(event => change = event);

    stars()[4].click();
    fixture.detectChanges();

    expect(change).toEqual({oldValue: 2, newValue: 5});
    expect(lit()).toBe(5);
  });
});
