import { Component, input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-life-cycle',
  styleUrl: './life-cycle.css',
  templateUrl: './life-cycle.html',
})
export class LifeCycle implements OnChanges, OnInit {
  constructor() {
    console.log('0️⃣. Constructor');
  }
  name = input('');

  ngOnChanges(changes: SimpleChanges) {
    console.log('1️⃣. On change', changes['name']);
  }

  ngOnInit() {
    console.log('2️⃣. On Init');
  }

  ngDoCheck() {
    console.log('3️⃣. ngDoCheck');
  }
}
