import {Component, input} from '@angular/core';
import {Product} from '../../interfaces/product.interface';
import {ProductImagePipe} from '../../pipes/product-image.pipe';
import {CurrencyPipe} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-product-table',
  imports: [
    ProductImagePipe,
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './product-table.html'
})
export class ProductTable {

  products = input.required<Product[]>();

}
