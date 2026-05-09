import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
addition: any;
  button(){
    alert("Welcome to Angular 16");
  }
  add(a:number, b:number):number {
    return a+b
  }
}
