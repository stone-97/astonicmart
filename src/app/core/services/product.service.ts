import { Injectable } from '@angular/core';

export interface Product{
  img: string;
  title: string;
  price: string;
  oldPrice: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

   private products: Product[] = [
    {
      img: '../../../../assets/img/3M-6800-Full-Face-mask.jpg',
      title: 'Addidas New Hammer sole for Sports person',
      price: '$150.00',
      oldPrice: '$210.00'
    },
    {
      img: '../../../../assets/img/respirator-3M-FFP3-.jpg',
      title: 'Addidas New Hammer sole for Sports person',
      price: '$150.00',
      oldPrice: '$210.00'
    },
    {
      img: '../../../../assets/img/Panda-Safety-Boot.webp',
      title: 'Addidas New Hammer sole for Sports person',
      price: '$150.00',
      oldPrice: '$210.00'
    },
    {
      img: '../../../../assets/img/3m6200mask.jpeg',
      title: 'New set 1',
      price: '$150.00',
      oldPrice: '$210.00'
    },
    {
      img: '../../../../assets/img/lemon & blue R vest.avif',
      title: 'New set 2',
      price: '$150.00',
      oldPrice: '$210.00'
    },
    {
      img: '../../../../assets/img/anti cut gloves.webp 2.jpg',
      title: 'Addidas New Hammer sole for Sports person',
      price: '$150.00',
      oldPrice: '$210.00'
    }
  ];
  constructor() { }

  getProducts(){
    return this.products;
  }


}
