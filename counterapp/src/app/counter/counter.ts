import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter:number =0;
  increment(no:number){
    if(no<10){
      no++
      return no;
    }else{
      alert("limit reach");
    }    
  }
  decrement(no:number){
    if(no>0){
      no--;
      return no;
    }else{
      alert("no can not be less than 0");

    }
  }

}
