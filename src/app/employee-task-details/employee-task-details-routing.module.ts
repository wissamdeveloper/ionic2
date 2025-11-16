import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EmployeeTaskDetailsPage } from './employee-task-details.page';

const routes: Routes = [
  {
    path: '',
    component: EmployeeTaskDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EmployeeTaskDetailsPageRoutingModule { }
