import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../services/admin.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-stock',
  templateUrl: './add-stock.component.html',
  styleUrls: ['./add-stock.component.css']
})
export class AddStockComponent {
  constructor(private adminService:AdminService,private router:Router,private activateRoute:ActivatedRoute){}
  id:any
  isActivateYn:boolean = false
  product:any

  ngOnInit(){
    this.id = this.activateRoute.snapshot.paramMap.get('id')
    if(this.id){
      this.isActivateYn = true
    }
    this.edit()

  }

productForm = new FormGroup({
  name: new FormControl('', Validators.required),
  category: new FormControl('', Validators.required),
  price: new FormControl('', Validators.required),
  stock: new FormControl('', Validators.required),
  // imagUrl:new FormControl('',Validators.required),
});

isRequired(field: string) {
  const control = this.productForm.get(field);
  return control?.touched && control?.invalid;
}

onFileChange(event: any) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
  }
}

onSubmit() {
  if(this.isActivateYn){
      this.adminService.editProduct(this.productForm.value,this.id)
          this.router.navigate(['mystock'])

    }
    else{
    if (this.productForm.valid) {
    console.log(this.productForm.value);
    console.log(this.productForm.value);
    this.adminService.insertProduct(this.productForm.value)
    this.router.navigate(['mystock'])
    }
    }
  
}
edit(){
  if(this.isActivateYn){
      this.product = this.adminService.products.find((elem)=>elem.id == this.id)
      this.productForm.setValue({
        name: this.product.name,
        category: this.product.category,
        price: this.product.price,
        stock: this.product.stock,
      })
    }

}


}
