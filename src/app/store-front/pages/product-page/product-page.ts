import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {ProductsService} from '../../../products/services/products.service';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProductCarousel} from '../../../products/components/product-carousel/product-carousel';

@Component({
  selector: 'app-product-page',
  imports: [
    ProductCarousel
  ],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {

  activateRoute = inject(ActivatedRoute);
  productService = inject(ProductsService);

  productIdSlug = this.activateRoute.snapshot.params['idSlug'];

  productsResource = rxResource({
    params: () => ({}),
    stream: ({ params }) => {
      return this.productService.getProductById(this.productIdSlug);
    }
  })


}
