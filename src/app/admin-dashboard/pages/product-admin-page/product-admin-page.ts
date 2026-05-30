import {Component, effect, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {rxResource, toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {ProductsService} from '../../../products/services/products.service';
import {ProductDetails} from './product-details/product-details';

@Component({
  selector: 'app-product-admin-page',
  imports: [ProductDetails],
  templateUrl: './product-admin-page.html',
  styleUrl: './product-admin-page.css',
  standalone: true
})
export class ProductAdminPage {

  activateRoute = inject(ActivatedRoute);
  router = inject(Router);
  producService = inject(ProductsService)

  productId = toSignal(this.activateRoute.params.pipe(
    map((params) => params['id'])
  ));


  productsResource = rxResource({
    params: () => ({id: this.productId()}),
    stream: ({params}) => {
      return this.producService.getProductById(params.id);
    },
  });

  redirectEffect = effect(() => {
    if (this.productsResource.error()) {
      this.router.navigate(['/admin/products']);
    }
  });

}
export default ProductAdminPage
