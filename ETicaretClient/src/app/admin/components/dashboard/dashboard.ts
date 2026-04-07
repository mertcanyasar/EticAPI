import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base-component';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard extends BaseComponent implements  OnInit {
  constructor(spinner: NgxSpinnerService) {
    super(spinner);
  }

ngOnInit(): void {
  this.showSpinner(SpinnerType.BallClipRotateMultiple);
}

}
