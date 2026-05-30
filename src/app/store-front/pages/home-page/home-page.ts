import {Component, inject, signal} from '@angular/core';
import {CardComponent} from '../../../products/components/card-component/card-component';
import {ProductsService} from '../../../products/services/products.service';
import {rxResource, toSignal} from '@angular/core/rxjs-interop';
import {Pagination} from '../../../shared/pagination/pagination/pagination';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';

@Component({
  selector: 'app-home-page',
  imports: [
    CardComponent,
    Pagination
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {

  productsServices = inject(ProductsService);

  activateRoute = inject(ActivatedRoute)

  currentPage = toSignal(this.activateRoute.queryParamMap.pipe(
    map(params => params.get('page') ?? '1'),
    map(page => parseInt(page)),
  ), { initialValue : 1})

  productsResource = rxResource({
    params: () => ({ page: this.currentPage() - 1 }),
    stream: ({ params }) => {
      return this.productsServices.getProducts({
        offset: params.page * 9
      });
    },
  });


}
