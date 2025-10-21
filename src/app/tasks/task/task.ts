import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import {type Tasks } from './task.model';
import { Card } from "../../shared/card/card";
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [Card],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() tasks!: Tasks;
  // @Output() complete=new EventEmitter<string>()

  private tasksService=inject(TasksService)

  onCompleteTask() {
    // this.complete.emit(this.tasks.id);
    this.tasksService.removeTask(this.tasks.id);
  }
}



