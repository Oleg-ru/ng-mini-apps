import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-default-strategy',
  styleUrl: './default-strategy.css',
  templateUrl: './default-strategy.html',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class DefaultStrategy {
  get renderCheck() {
    console.log('EAGER: Template evaluated');
    return "Eager: I am checked every more"
  }
}
