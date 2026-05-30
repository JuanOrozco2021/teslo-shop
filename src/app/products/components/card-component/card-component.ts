import {Component, computed, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Product} from '../../interfaces/product.interface';
import {SlicePipe} from '@angular/common';
import {ProductImagePipe} from '../../pipes/product-image.pipe';

@Component({
  selector: 'app-card-component',
  imports: [
    RouterLink,
    SlicePipe,
    ProductImagePipe
  ],
  templateUrl: './card-component.html',
  styleUrl: './card-component.css',
})
export class CardComponent {

  product= input.required<Product>();

  imageUrl = computed(() => {
    return `http://localhost:3000/api/files/product/${this.product().images[0]
    }`
  });
}
