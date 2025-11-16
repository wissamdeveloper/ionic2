import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Attendance2Page } from './attendance2.page';

const routes: Routes = [
  {
    path: '',
    component: Attendance2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Attendance2PageRoutingModule {}
