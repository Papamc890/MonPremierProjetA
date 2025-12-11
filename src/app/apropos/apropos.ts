import { NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-apropos',
  imports: [NgStyle],
  templateUrl: './apropos.html',
  styleUrl: './apropos.css',
})
export class Apropos {
  photo = signal('images/ffilles.avif');
  des = 'photo dune fille';  
  compteur = signal(0);

  add() {
    // this.compteur.update(value => value + 1);
    if(this.compteur()<10){
      this.compteur.set(this.compteur()+1)
      
      
    }
  }

  diminuer() {
   
    if (this.compteur()>0) {
      this.compteur.set(this.compteur()-1)
    }
  }

  reset(){
    this.compteur.set(0);
  }
}