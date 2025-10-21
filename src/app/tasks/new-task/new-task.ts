import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {type NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css'
})
export class NewTask {
@Input() userId!:string;
@Output() close=new EventEmitter<void>();

  private tasksService=inject(TasksService)

  onCancel(){
    this.close.emit()
  }

  // @Output() add=new EventEmitter<NewTaskData>()
  enteredTitle='';
  enteredSummary='';
  enteredDate=''
  onSubmit(){
    // this.add.emit({
    //   title:this.enteredTitle,
    //   summary:this.enteredSummary,
    //   date:this.enteredDate,

    this.tasksService.addTasks({

      title:this.enteredTitle,
      summary:this.enteredSummary,
      date:this.enteredDate
    },this.userId)

    this.close.emit();
    // })
  }
}

