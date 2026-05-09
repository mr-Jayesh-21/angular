import { Component } from '@angular/core';

@Component({
  selector: 'app-personal',
  imports: [],
  templateUrl: './personal.html',
  styleUrl: './personal.css',
})
export class Personal {
  name : string = ""
  email:string=""
  phone:string=""

  click(name:string,email:string,phone:string){
      this.name=name
      this.email=email
      this.phone=phone
  }
}
