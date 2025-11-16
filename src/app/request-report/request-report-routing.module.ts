import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RequestReportPage } from './request-report.page';

const routes: Routes = [
  {
    path: '',
    component: RequestReportPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RequestReportPageRoutingModule {}
