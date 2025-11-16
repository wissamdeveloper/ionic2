// tab-bar-routing.module.ts
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabBarPage } from './tab-bar.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabBarPage,
    children: [
      {
        path: 'home2',
        children: [
          {
            path: '',
            loadChildren: () =>
              import('../home2/home2.module').then(m => m.Home2PageModule)
          }
        ]
      },
      {
        path: 'reports',
        children: [
          {
            path: '',
            loadChildren: () =>
              import('../reports/reports.module').then(m => m.ReportsPageModule)
          }
        ]
      },
      {
        path: 'attendance',
        children: [
          {
            path: '',
            loadChildren: () =>
              import('../attendance/attendance.module').then(m => m.AttendancePageModule)
          }
        ]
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
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabBarPageRoutingModule { }