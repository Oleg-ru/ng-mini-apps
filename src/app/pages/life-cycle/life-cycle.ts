import { Component, input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-life-cycle',
  styleUrl: './life-cycle.css',
  templateUrl: './life-cycle.html',
})
export class LifeCycle implements OnChanges {
  constructor() {
    console.log('0️⃣. Constructor');
  }
  name = input('');

  ngOnChanges(changes: SimpleChanges) {
    console.log('1️⃣. On change', changes['name']);
  }
}
