import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { takeUntil } from 'rxjs';
import { NewTask } from "./new-task/new-task";

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input() userId?: string;
  @Input() name?: string;
  @Input() avatar?: string;
  isAddTask: boolean = false;

  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'master angular then make projects',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Master python',
      summary: 'master python then make projects',
      dueDate: '2025-12-31',
    },
    {
      id: 't3',
      userId: 'u5',
      title: 'Master C',
      summary: 'master C then make projects',
      dueDate: '2025-12-31',
    },
    {
      id: 't4',
      userId: 'u1',
      title: 'Master java',
      summary: 'master java then make projects',
      dueDate: '2025-12-31',
    },
    {
      id: 't5',
      userId: 'u2',
      title: 'Master React',
      summary: 'master React then make projects',
      dueDate: '2025-12-31',
    },
  ];



  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }

  onCompleteTask(taskId:string) {
    this.tasks=this.tasks.filter((task)=>task.id!==taskId)
    
  }


  onStartAddTask() {
    this.isAddTask = !this.isAddTask;
  }

  onCancelAddTask(){
    this.isAddTask=false;
  }
}

