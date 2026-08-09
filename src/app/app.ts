import { Component } from '@angular/core';
import { faker } from '@faker-js/faker';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  randomText = faker.lorem.sentence();
  enteredText = '';

  onInput(value: string){
    this.enteredText = value;
  }

  compare(randomLetter:string, enteredLetter:string){
    if (!enteredLetter){
      return 'pending';
    }
    return randomLetter === enteredLetter ? 'correct' : 'incorrect';
  }

  checkSuccess(){
    return this.enteredText === this.randomText;
  }
}
