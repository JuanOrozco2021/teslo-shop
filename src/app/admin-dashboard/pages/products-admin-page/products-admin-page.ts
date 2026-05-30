import {Component, inject, signal} from '@angular/core';
import {ProductTable} from '../../../products/components/product-table/product-table';
import {ProductsService} from '../../../products/services/products.service';
import {rxResource, toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';
import {Pagination} from '../../../shared/pagination/pagination/pagination';

@Component({
  selector: 'app-products-admin-page',
  imports: [
    ProductTable,
    Pagination
  ],
  templateUrl: './products-admin-page.html',
  styleUrl: './products-admin-page.css',
})
export class ProductsAdminPage {

  productPerPage = signal(10)

  gender = '';
  productService = inject(ProductsService);
  activateRoute = inject(ActivatedRoute);
  currentPage = toSignal(this.activateRoute.queryParamMap.pipe(
    map(params => params.get('page') ?? '1'),
    map(page => parseInt(page)),
  ), {initialValue: 1})

  productsResource = rxResource({
    params: () => ({page: this.currentPage() - 1,
    limit: this.productPerPage()}),
    stream: ({params}) => {
      return this.productService.getProducts({
        offset: params.page * 9,
        limit: params.limit
      });
    },
  });
}
