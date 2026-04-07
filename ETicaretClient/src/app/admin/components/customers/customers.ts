import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base-component';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-customers',
  standalone: false,
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService) {
    super(spinner);
  }

ngOnInit(): void {
  this.showSpinner(SpinnerType.BallClipRotateMultiple);
}

}
