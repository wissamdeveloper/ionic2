import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Attendance2PageRoutingModule } from './attendance2-routing.module';

import { Attendance2Page } from './attendance2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Attendance2PageRoutingModule
  ],
  declarations: [Attendance2Page]
})
export class Attendance2PageModule {}
