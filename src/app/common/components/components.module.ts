import {NgModule} from '@angular/core';
import {LoadingComponent} from './loading/loading.component';
import {NoDataComponent} from './no-data/no-data.component';
import {StarRatingComponent} from './star-rating/star-rating.component';


@NgModule({
  declarations: [LoadingComponent, NoDataComponent, StarRatingComponent],
  imports: [],
  exports: [LoadingComponent, NoDataComponent, StarRatingComponent]
})
export class ComponentsModule {
}
