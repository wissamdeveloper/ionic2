import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RequestReportPageRoutingModule } from './request-report-routing.module';

import { RequestReportPage } from './request-report.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RequestReportPageRoutingModule
  ],
  declarations: [RequestReportPage]
})
export class RequestReportPageModule {}
