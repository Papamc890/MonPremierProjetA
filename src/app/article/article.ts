import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-article',
  imports: [FormsModule],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {
nom:string='CAMARA'
stock:number=20
photo:string='images/b.webp'
commentaire:string='Teste article'
dimunierStock() { 
  if(this.stock > 0) {
    this.stock = this.stock - 1;
  }
  
//  dimunierStock() {
//   if (this.stock > 0) {
//     this.stock--; 
//   }
// } 


}  
}
