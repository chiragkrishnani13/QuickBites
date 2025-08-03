import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoggedInAdmin: any = false;
  isLoggedInCanditate: any = false;
  isLoggedIn:boolean = false
  loggedInUserName:string = ""


  constructor() { 
    this.loadData()
  }
  users:any[] = [] 
  insertUser(data:any){
    console.log(data);
    this.users.push(data)
    localStorage.setItem("users",JSON.stringify(this.users)) 
  }
    userType(data:any){
      console.log(data);
    if(data == "Admin"){
      this.isLoggedInAdmin = true
      this.isLoggedInCanditate = false
    }
    else{
      this.isLoggedInCanditate = true
      this.isLoggedInAdmin = false
    }


    localStorage.setItem("isLoggedInUser",JSON.stringify(this.isLoggedInCanditate))
    localStorage.setItem("isLoggedInAdmin",JSON.stringify(this.isLoggedInAdmin))
  }
  loadData(){
    this.users= JSON.parse(localStorage.getItem("users") ?? '[]')
    this.isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn") ?? 'false')
    this.isLoggedInAdmin = JSON.parse(localStorage.getItem("isLoggedInAdmin") ?? 'false');
    this.isLoggedInCanditate = JSON.parse(localStorage.getItem("isLoggedInUser") ?? 'false');
    this.loggedInUserName = JSON.parse(localStorage.getItem("loggedInUserName") ?? '""')


  }
  updateLoggedInDetails(data:any){
    console.log("object");
    localStorage.setItem("isLoggedIn",JSON.stringify(this.isLoggedIn))
    localStorage.setItem("loggedInUserName",JSON.stringify(data))
  }
  
}
