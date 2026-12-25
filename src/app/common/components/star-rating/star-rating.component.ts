import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';

export interface StarRatingChange {
  oldValue: number;
  newValue: number;
}

/** Five clickable stars. Replaces the ng-starrating package, which has no release for current Angular. */
@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class StarRatingComponent {
  @Input() value = 0;
  @Input() checkedcolor = 'gold';
  @Input() uncheckedcolor = 'gray';
  @Input() size = '24px';
  @Output() rate = new EventEmitter<StarRatingChange>();

  readonly stars = [1, 2, 3, 4, 5];
  hovered = 0;

  select(star: number) {
    const oldValue = this.value;
    this.value = star;
    this.rate.emit({oldValue, newValue: star});
  }
}
