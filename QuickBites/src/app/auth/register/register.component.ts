import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userNameError!:boolean


  user = new FormGroup({
    username:new FormControl('chirag',[Validators.required]),
    fullName:new FormControl('chirag',[Validators.required]),
    email:new FormControl('c@gmail.com',[Validators.email]),
    location:new FormControl('Mubai',[Validators.required]),
    password:new FormControl('chirag',[Validators.required]),
    confirmPassword:new FormControl('chirag',[Validators.required]),
    userType:new FormControl('',[Validators.required])


  })
  constructor(private authService:AuthService,private router:Router){}

  onSubmit() {
    this.authService.insertUser(this.user.value)
      this.authService.userType(this.user.value.userType)
      this.router.navigate(['login'])

}
  isUsernameTaken() {
    this.user.get('username')?.valueChanges.subscribe((value:any)=>{
      console.log(this.authService.users);
      let users=this.authService.users
        for(let user of users){
          console.log(user);
        if(value!='' && user.username.trim()===value.trim()){
          this.userNameError=true
          break
        }
        else{
          this.userNameError=false
        }
      }
    })
  }
  ngOnInit(){
    this.isUsernameTaken()
  }


}
