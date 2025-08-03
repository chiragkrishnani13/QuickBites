import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { HomepageComponent } from './shared/homepage/homepage.component';
import { MystockComponent } from './admin/mystock/mystock.component';
import { AddStockComponent } from './admin/add-stock/add-stock.component';
import { CartComponent } from './user/cart/cart.component';
import { ProfileComponent } from './user/profile/profile.component';

const routes: Routes = [
  {
    path:"login",
    component:LoginComponent
  },
  {
    path:"register",
    component:RegisterComponent

  },
  {
    path:'home',
    component:HomepageComponent
  },
  {
    path:'mystock',
    component:MystockComponent
  },
  {
    path:'addStock',
    component:AddStockComponent
  },
  {
    path:'addStock/:id',
    component:AddStockComponent
  },
  {
    path:"cart",
    component:CartComponent
  },
  {
    path:'profile',
    component:ProfileComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
