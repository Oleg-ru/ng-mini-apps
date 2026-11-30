import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post-service';

@Component({
  imports: [CommonModule],
  selector: 'app-pipes',
  styleUrl: './pipes.css',
  templateUrl: './pipes.html',
})
export class Pipes {
  title = 'Angular 22 ❤️';
  //async pipe
  public postService = inject(PostService);
  posts = this.postService.getPosts();

  //currency pipe
  price = 1995;

  //date pipe
  date = new Date();

  //I18nPlural pipe
  items = 2;

  //I18nSelect pipe
  gender = 'male';

  //JSON pipe
  car = {
    color: "red",
    engine: "v8",
    places: 2,
    supercar: true
  }

  //percent
  percent = 0.56

  //slice
}
