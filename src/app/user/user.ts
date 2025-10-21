import { Component, computed, EventEmitter, Input, Output, signal,output } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';//this is an array
import {type Userobj } from './user.model';
import { Card } from "../shared/card/card";

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  // @Input({ required: true }) id!: string;
  // @Input({required:true}) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Input() user!: Userobj;
  @Input() selected!: boolean;
  @Output() select = new EventEmitter();
  // select=output<string>()
  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }
  
  OnselectUser() {
    this.select.emit(this.user.id);
  }

}