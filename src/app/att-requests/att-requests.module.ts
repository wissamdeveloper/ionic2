import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AttRequestsPageRoutingModule } from './att-requests-routing.module';

import { AttRequestsPage } from './att-requests.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AttRequestsPageRoutingModule
  ],
  declarations: [AttRequestsPage]
})
export class AttRequestsPageModule {}
