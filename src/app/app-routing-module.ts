import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
const routes: Routes = [
  {
    path: '',
    redirectTo:'employee/add',
    pathMatch:'full'
  },
  {
    path: 'employee/add',
    loadChildren: () => import('./employee/employee/employee-module').then(m => m.EmployeeModule)
  },
  {
    path: '**',
    redirectTo:'employee/add',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
