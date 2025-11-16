import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MakeAttendancePage } from './make-attendance.page';

const routes: Routes = [
  {
    path: '',
    component: MakeAttendancePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MakeAttendancePageRoutingModule {}
