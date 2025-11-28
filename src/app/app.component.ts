import { Component } from '@angular/core';
import { GestorPersonesComponent } from './components/gestor-persones/gestor-persones.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GestorPersonesComponent],
  template: '<app-gestor-persones></app-gestor-persones>'
})
export class AppComponent {
  title = 'gestio-persones';
}
