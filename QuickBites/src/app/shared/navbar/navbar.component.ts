import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';
import { SearchService } from '../search.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isLoggedIn!:boolean;
  isLoggedInCandiate!:boolean
  isLoggedInAdmin!:boolean
  constructor(private authService:AuthService,private router:Router,private searchService:SearchService){
  }
  ngOnInit(){
    this.isLoggedIn = this.authService.isLoggedIn
    this.isLoggedInCandiate = this.authService.isLoggedInCanditate
    this.isLoggedInAdmin = this.authService.isLoggedInAdmin

  }

  navigate(){
    this.router.navigate(['mystock'])

  }
  navigateCart(){
    this.router.navigate(['cart'])
  }
  navigateProfile(){
    this.router.navigate(['profile'])
  }
   onSearchChange(event: any) {
    const term = event.target.value;
    this.searchService.setSearchTerm(term);
  }
}
