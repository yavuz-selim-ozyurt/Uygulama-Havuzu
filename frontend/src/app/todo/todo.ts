// src/app/todo/todo.ts
import { Component } from '@angular/core';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id?: string;         
  title: string;
  isDone: boolean;
  createdAt?: Date;    
}

@Component({
  selector: 'app-todo',
  standalone: true,
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class Todo {
  apiUrl = 'https://localhost:58445/api/todo'; 
  todos: TodoItem[] = [];
  newTitle: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  // Ortak header (JWT token ekle)
  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('token'); // login/register sonrası kaydedilmiş olmalı
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  // 📌 Listeyi yükle
  loadTodos(): void {
    this.http.get<TodoItem[]>(this.apiUrl, this.getAuthHeaders()).subscribe({
      next: (data) => {
        this.todos = data.map(t => ({
          ...t,
          createdAt: t.createdAt ? new Date(t.createdAt) : undefined
        }));
      },
      error: (err) => console.error('Liste yüklenemedi:', err)
    });
  }

  // ➕ Ekle
  addTodo(): void {
    if (!this.newTitle.trim()) return;

    const todo = { title: this.newTitle, isDone: false };
    this.http.post<TodoItem>(this.apiUrl, todo, this.getAuthHeaders()).subscribe({
      next: (created) => {
        this.newTitle = '';
        this.todos.push({
          ...created,
          createdAt: created.createdAt ? new Date(created.createdAt) : new Date()
        });
      },
      error: (err) => console.error('Ekleme hatası:', err)
    });
  }

  // 🔄 Güncelle
  toggleDone(todo: TodoItem): void {
    if (!todo.id) return;

    const updated = { ...todo, isDone: !todo.isDone };
    this.http.put(`${this.apiUrl}/${todo.id}`, updated, this.getAuthHeaders()).subscribe({
      next: () => (todo.isDone = !todo.isDone),
      error: (err) => console.error('Güncelleme hatası:', err)
    });
  }

  // ❌ Sil
  deleteTodo(id?: string): void {
    if (!id) return;

    this.http.delete(`${this.apiUrl}/${id}`, this.getAuthHeaders()).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== id);
      },
      error: (err) => console.error('Silme hatası:', err)
    });
  }
}
