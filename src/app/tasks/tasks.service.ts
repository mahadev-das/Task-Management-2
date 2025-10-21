import { Injectable } from "@angular/core";
import {type NewTaskData } from "./task/task.model";


@Injectable({providedIn:"root"})
export class TasksService{
    private tasks = [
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

  getUserTasks(userId:string){
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTasks(taskData:NewTaskData,userId:string){
    this.tasks.push({

      id: 't'+ this.tasks.length+1,
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
    })
  }

  removeTask(id:string){
    this.tasks=this.tasks.filter((task)=>task.id!==id)
  }
}