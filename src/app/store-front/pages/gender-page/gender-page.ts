import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {rxResource, toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {CardComponent} from '../../../products/components/card-component/card-component';
import {ProductsService} from '../../../products/services/products.service';

@Component({
  selector: 'app-gender-page',
  imports: [
    CardComponent
  ],
  templateUrl: './gender-page.html',
  styleUrl: './gender-page.css',
})
export class GenderPage {

  route = inject(ActivatedRoute)
  productsServices = inject(ProductsService);

  gender = toSignal(
    this.route.params.pipe(
      map(({gender}) => gender)
    )
  )

  productsResource = rxResource({
    params: () => ({gender: this.gender()}),
    stream: ({ params }) => {
      return this.productsServices.getProducts({
        gender: this.gender(),
      });
    }
  })
}
