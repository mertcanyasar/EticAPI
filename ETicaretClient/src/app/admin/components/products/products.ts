import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base-component';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpClientService } from '../../../services/common/http-client-service';
import { Product } from '../../../contracts/product';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService, private httpClientService: HttpClientService) {
    super(spinner);

  }

ngOnInit(): void {
  this.showSpinner(SpinnerType.BallClipRotateMultiple);


  this.httpClientService.get<Product[]>({
    controller:"products"
  }).subscribe(data => console.log(data));
/*
   this.httpClientService.delete({
    controller:"products"
  },"019c2df8-59ca-70f9-8cf0-864516499be4")
  .subscribe();
  */

  /*this.httpClientService.post({
    controller:"products"
  },{
    name:"Test Product",
    stock:100,
    price:10
  }).subscribe();

  */

 /* this.httpClientService.put({
    controller:"products",
  },{
    id:"019c2df8-59ca-70f9-8cf0-864516499be4",
    name:"Updated Product",
    stock:150,
    price:15
  }).subscribe();
  */

}}
