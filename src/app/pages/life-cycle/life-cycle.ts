import { Component, input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { DefaultStrategy } from '../default-strategy/default-strategy';
import { OnPushStrategy } from '../on-push-strategy/on-push-strategy';

@Component({
  imports: [DefaultStrategy, OnPushStrategy],
  selector: 'app-life-cycle',
  styleUrl: './life-cycle.css',
  templateUrl: './life-cycle.html',
})
export class LifeCycle {
  count = signal(0);

  increment() {
    this.count.update(prev => prev + 1);
  }

  constructor() {
    console.log('0️⃣. Constructor');
  }
  name = input('');

  // ngOnChanges(changes: SimpleChanges) {
  //   console.log('1️⃣. On change', changes['name']);
  // }
  //
  // ngOnInit() {
  //   console.log('2️⃣. On Init');
  // }
  //
  // ngDoCheck() {
  //   console.log('3️⃣. ngDoCheck');
  // }
}
