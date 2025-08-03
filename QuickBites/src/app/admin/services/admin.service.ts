import { EventEmitter, Injectable, Output } from '@angular/core';
import { AuthService } from 'src/app/auth/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private authService:AuthService) {
    this.loadData()
   }
  products:any[] = []
  count:any

 

  insertProduct(data:any){
    this.count++
    this.authService.loadData()
    let product={
      ...data,
      id:this.count,
      user:this.authService.loggedInUserName
    }
    console.log(this.products);
    
    this.products.push(product)
    localStorage.setItem('products',JSON.stringify(this.products))
        this.saveData();


  }
  loadData(){
    this.products = JSON.parse(localStorage.getItem('products') ?? '[]')
    this.count = Number(localStorage.getItem("productCount") ?? 1)

    
  }
  editProduct(data:any,id:any){
    let product = {
      ...data,
      id,
      user:this.authService.loggedInUserName

    }
    let productIndex = this.products.findIndex((elem)=>elem.id == id)
    this.products[productIndex] = product
    localStorage.setItem("products",JSON.stringify(this.products))
          this.saveData();



  }
  deleteProduct(id:any){
    let products = this.products.filter((elem)=>elem.id != id)
    this.products = products
    localStorage.setItem("products",JSON.stringify(this.products))


  }
  
   saveData() {
    localStorage.setItem('products', JSON.stringify(this.products));
    localStorage.setItem('productCount', String(this.count));
  }
  updateStock(productId: number, quantity: number) {
    let product = this.products.find(p => p.id === productId);
    if (product) {
      product.stock = Math.max(0, (product.stock ?? 0) - quantity);
      this.saveData();
    }
  }
  happyHour = {
  enabled: true,
  start: '10:28', // 4 PM
  end: '12:00',   // 6 PM
  discountPercent: 20
};

isHappyHourActive(): boolean {
  if (!this.happyHour.enabled) return false;

  const now = new Date();
  const [startH, startM] = this.happyHour.start.split(':').map(Number);
  const [endH, endM] = this.happyHour.end.split(':').map(Number);

  const startTime = new Date();
  startTime.setHours(startH, startM, 0);

  const endTime = new Date();
  endTime.setHours(endH, endM, 0);

  return now >= startTime && now <= endTime;
}

}
