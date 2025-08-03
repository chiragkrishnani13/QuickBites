import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
constructor(private authService:AuthService, private router: Router){}
  loginFormGroup = new FormGroup({
    username:new FormControl('',[Validators.required]),
    password:new FormControl('',[Validators.required])
  })

  isRequired(name:string){
    return this.loginFormGroup.get(name)?.errors?.['required'] && this.loginFormGroup.get(name)?.invalid && this.loginFormGroup.get(name)?.touched
  }

  submitForm(){
    console.log(this.loginFormGroup.value)
    this.authService.isLoggedIn = true
    this.checkIfUserIsValid(this.loginFormGroup.get('username')?.value, this.loginFormGroup.get('password')?.value,)
    
  }

  invalidCredentials=false
  

  checkIfUserIsValid(username:any,password:any){
    let users=this.authService.users
    console.log(users);
    for(let user of users){
        if(user.username===username && user.password===password){

          this.authService.updateLoggedInDetails(user.username)
          this.authService.userType(user.userType)
          this.router.navigate(['home'])

        }
        else{
          this.invalidCredentials=true
        }
      }
  }
}
