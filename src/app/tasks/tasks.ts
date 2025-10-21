import { Component, inject, Input } from '@angular/core';
import { Task } from './task/task';
import { takeUntil } from 'rxjs';
import { NewTask } from "./new-task/new-task";
import {type NewTaskData } from './task/task.model';
import{TasksService} from './tasks.service'

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input() userId!: string;
  @Input() name?: string;
  @Input() avatar?: string;
  isAddTask: boolean = false;

  // constructor(private tasksService:TasksService){}
  private tasksService=inject(TasksService)



  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId)
  }


  onStartAddTask() {
    this.isAddTask = !this.isAddTask;
  }

  onCloseAddTask(){
    this.isAddTask=false;
  }

}

