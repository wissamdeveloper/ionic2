import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  //{
  //path: 'home',
  //loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  //},
  {
    path: '',
    redirectTo: 'homepage',
    pathMatch: 'full'
  },
  {
    path: 'assigntask',
    loadChildren: () => import('./assigntask/assigntask.module').then(m => m.AssigntaskPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: '',
    loadChildren: () => import('./tab-bar/tab-bar.module').then(m => m.TabBarPageModule)
  },
  {
    path: '',
    loadChildren: () => import('./fatabs/fatabs.module').then(m => m.FatabsPageModule)
  },
  {
    path: 'signup',
    loadChildren: () => import('./signup/signup.module').then(m => m.SignupPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'home2',
    loadChildren: () => import('./home2/home2.module').then(m => m.Home2PageModule)
  },
  {
    path: 'homepage',
    loadChildren: () => import('./homepage/homepage.module').then(m => m.HomepagePageModule)
  },
  {
    path: 'tab-bar',
    loadChildren: () => import('./tab-bar/tab-bar.module').then(m => m.TabBarPageModule)
  },
  {
    path: 'reports',
    loadChildren: () => import('./reports/reports.module').then(m => m.ReportsPageModule)
  },
  {
    path: 'attendance',
    loadChildren: () => import('./attendance/attendance.module').then(m => m.AttendancePageModule)
  },
  {
    path: 'att-requests',
    loadChildren: () => import('./att-requests/att-requests.module').then(m => m.AttRequestsPageModule)
  },
  {
    path: 'request-report',
    loadChildren: () => import('./request-report/request-report.module').then(m => m.RequestReportPageModule)
  },
  {
    path: 'make-attendance',
    loadChildren: () => import('./make-attendance/make-attendance.module').then(m => m.MakeAttendancePageModule)
  },
  {
    path: 'assigntask',
    loadChildren: () => import('./assigntask/assigntask.module').then(m => m.AssigntaskPageModule)
  },
  // {
  //   path: 'task-details',
  //   loadChildren: () => import('./task-details/task-details.module').then(m => m.TaskDetailsPageModule)
  // },
  {
    path: 'task-details/:id',
    loadChildren: () => import('./task-details/task-details.module').then(m => m.TaskDetailsPageModule)
  },
  {
    path: 'employee-task-details/:id',
    loadChildren: () => import('./employee-task-details/employee-task-details.module').then(m => m.EmployeeTaskDetailsPageModule)
  },
  {
    path: 'attendance2',
    loadChildren: () => import('./attendance2/attendance2.module').then(m => m.Attendance2PageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
