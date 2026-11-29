import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../../user';

@Component({
  imports: [FormsModule],
  selector: 'app-template-driven-form',
  styleUrl: './template-driven-form.css',
  templateUrl: './template-driven-form.html',
})
export class TemplateDrivenForm implements OnInit {
  userObject: User = {};

  ngOnInit() {
    // this.userObject = {
    //   firstName: 'lele',
    //   lastName: 'Pele',
    //   email: 'example@mail.com',
    //   password: '123456',
    //   isCheck: true,
    // };
  }

  onSubmit(userForm: NgForm) {
    console.log(userForm.value);
  }

  setValues(userForm: NgForm) {
    let user: User = {
      firstName: 'lele',
      lastName: 'Pele',
      email: 'example@mail.com',
      password: '123456',
      isCheck: true,
    };

    userForm.setValue(user);
  }

  reset(userForm: NgForm) {
    userForm.reset()
  }
}
