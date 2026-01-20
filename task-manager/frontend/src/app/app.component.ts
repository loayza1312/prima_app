import { Component, OnInit } from '@angular/core';
import { TaskService } from './task.service.ts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  tasks: any[] = [];
  newTask: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe((data: any) => this.tasks = data);
  }

  addTask() {
    if(this.newTask.trim()) {
      this.taskService.addTask(this.newTask).subscribe(() => {
        this.newTask = '';
        this.loadTasks();
      });
    }
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
  }
}
