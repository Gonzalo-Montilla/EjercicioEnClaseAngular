import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';  // Para usar ngModel
import { CommonModule } from '@angular/common';  // Para usar pipes y directivas
import { ProductoCardComponent } from './producto-card/producto-card';  // Importamos nuestro componente hijo

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, ProductoCardComponent],  // Agregamos el componente hijo
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  
  // Título de la aplicación (usando signals - Angular 17+)
  protected readonly title = signal('TIENDA DE PRODUCTOS');
  
  // Fecha actual
  protected readonly fechaActual = new Date();
  
  // Lista de productos (empezamos con algunos productos de ejemplo)
  protected productos = signal([
    'Laptop Dell',
    'Mouse Logitech',
    'Teclado Mecánico',
    'Monitor Samsung'
  ]);
  
  // Variable para mostrar/ocultar la lista
  protected mostrarLista = signal(true);
  
  // Variable para el nuevo producto que vamos a agregar
  protected nuevoProducto = '';
  
  // === MÉTODOS DE LA APLICACIóN ===
  
  // Método para alternar la visibilidad de la lista
  protected toggleLista() {
    this.mostrarLista.set(!this.mostrarLista());  // Cambia entre true/false
  }
  
  // Método para agregar un nuevo producto
  protected agregarProducto() {
    if (this.nuevoProducto.trim()) {  // Verificamos que no esté vacío
      // Actualizamos la señal agregando el nuevo producto
      this.productos.set([...this.productos(), this.nuevoProducto.trim()]);
      this.nuevoProducto = '';  // Limpiamos el input
    }
  }
}
