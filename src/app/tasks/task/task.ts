import { Component, EventEmitter, Input, Output } from '@angular/core';
import {type Tasks } from './task.model';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() tasks!: Tasks;
  @Output() complete=new EventEmitter<string>()

  onCompleteTask() {
    this.complete.emit(this.tasks.id);
  }
}



