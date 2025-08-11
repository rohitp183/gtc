import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing-module';
import { Departmnet } from './departmnet/departmnet';
import { TitleCasePipe } from './title-case-pipe';


@NgModule({
  declarations: [
    Departmnet,
    TitleCasePipe
  ],
  imports: [
    CommonModule,
    SharedRoutingModule
  ]
})
export class SharedModule { }
