import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-producto-card',
  imports: [],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css'
})
export class ProductoCardComponent {
  // === PROPIEDADES DE ENTRADA (@Input) ===
  
  // Recibimos el nombre del producto desde el componente padre
  @Input() nombreProducto: string = '';
  
  // Recibimos el número/índice del producto desde el componente padre
  @Input() numeroProducto: number = 0;
  
  // Podemos agregar más propiedades si queremos
  @Input() destacado: boolean = false;
}
