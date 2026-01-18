import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  pid!:number;
  pname!: String;
  pprice!:number;
  productslist:Product[] =[];
  addproduct(){
    this.productslist.push(id.this.pid,name:this.pname,price:this.pprice)
  }

  saveProduct(){
    if
  }

}
