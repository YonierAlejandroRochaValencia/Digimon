import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonList, IonItem, IonLabel, IonCheckbox, IonInput, IonButton, IonIcon, IonItemSliding, IonItemOptions, IonItemOption } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, logOutOutline } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.page.html',
  styleUrls: ['./todo.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonList, IonItem, IonLabel, IonCheckbox, IonInput, IonButton, IonIcon, IonItemSliding, IonItemOptions, IonItemOption]
})
export class TodoPage implements OnInit {
  public userName = '';
  public newTask = '';
  public todos: { task: string; completed: boolean }[] = [];

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    addIcons({ addOutline, trashOutline, logOutOutline });
  }

  ngOnInit() {
    this.userName = this.authService.currentUser() || 'Invitado';
    this.loadTodos();
  }

  loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      this.todos = JSON.parse(savedTodos);
    } else {
      // Tareas por defecto si no hay nada guardado
      this.todos = [
        { task: 'Explorar la API de Rick y Morty', completed: true },
        { task: 'Configurar el sistema de login', completed: true }
      ];
      this.saveTodos();
    }
  }

  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  addTodo() {
    if (this.newTask.trim().length > 0) {
      this.todos.push({ task: this.newTask, completed: false });
      this.newTask = '';
      this.saveTodos();
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
