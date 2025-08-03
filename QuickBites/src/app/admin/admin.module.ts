import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MystockComponent } from './mystock/mystock.component';
import { AddStockComponent } from './add-stock/add-stock.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    MystockComponent,
    AddStockComponent,
    
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AdminModule { }
