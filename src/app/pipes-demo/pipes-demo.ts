import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo implements OnInit {

  presentDate = new Date();
  today = new Date();

  price: number = 20000;

  Fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"];

  time$: Observable<Date> = interval(1000).pipe(
    map(() => new Date())
  );

  decimalNum1: number = 8.7589623;
  decimalNum2: number = 5.43;

  percentage: number = 0.75;

  username: string = 'Chin, Yuan Carlo M.';

  course: string = 'BS information technology';

  ngOnInit() {}
}
