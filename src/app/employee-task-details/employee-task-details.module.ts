import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EmployeeTaskDetailsPageRoutingModule } from './employee-task-details-routing.module';

import { EmployeeTaskDetailsPage } from './employee-task-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EmployeeTaskDetailsPageRoutingModule
  ],
  declarations: [EmployeeTaskDetailsPage]
})
export class EmployeeTaskDetailsPageModule { }
