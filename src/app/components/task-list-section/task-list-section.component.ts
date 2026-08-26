import { Component, inject } from '@angular/core';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list-section',
  imports: [TaskCardComponent],
  templateUrl: './task-list-section.component.html',
  styleUrl: './task-list-section.component.css',
})
export class TaskListSectionComponent {
  private readonly _taskSevice = inject(TaskService);

  ngOnInit() {
    this._taskSevice.todoTasks.subscribe((todoList) => {
      console.log('Lista de TODOS: ', todoList);

      todoList[0].name = 'Nome Alterado';

      this._taskSevice.carregarListaAtualDeToDos();
    });
  }
}
