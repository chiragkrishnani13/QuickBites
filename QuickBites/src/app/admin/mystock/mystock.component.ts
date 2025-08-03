import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-mystock',
  templateUrl: './mystock.component.html',
  styleUrls: ['./mystock.component.css']
})
export class MystockComponent {

editProduct(_t5: any) {
throw new Error('Method not implemented.');
}
  constructor(private router:Router,private authService:AuthService,private adminService:AdminService){

  }
  products:any[] = []
  navigate(){
    this.router.navigate(['addStock'])
    

  }
  ngOnInit(){
    this.products = this.adminService.products.filter((elem)=>elem.user == this.authService.loggedInUserName)
    console.log(this.adminService.products);

  }
  navigateEdit(id:any){
    this.router.navigate(['addStock',id])
  }
  deleteProduct(id: any) {
  this.adminService.deleteProduct(id)
  this.products = this.adminService.products.filter((elem)=>elem.user == this.authService.loggedInUserName)

}

}
