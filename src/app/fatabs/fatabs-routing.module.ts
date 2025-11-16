import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FatabsPage } from './fatabs.page';


const routes: Routes = [
  {
    path: 'fatabs',
    component: FatabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'attendance2',
        loadChildren: () => import('../attendance2/attendance2.module').then( m => m.Attendance2PageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  },
  {
    path: '',
    component: FatabsPage
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FatabsPageRoutingModule {}
