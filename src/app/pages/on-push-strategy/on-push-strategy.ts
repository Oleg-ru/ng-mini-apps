import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-on-push-strategy',
  styleUrl: './on-push-strategy.css',
  templateUrl: './on-push-strategy.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnPushStrategy {
  get renderCheck() {
    console.log('ONPUSH: Template evaluated');
    return 'OnPush: I am checked';
  }
}
