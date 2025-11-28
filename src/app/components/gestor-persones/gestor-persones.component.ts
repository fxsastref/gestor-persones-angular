import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Persona } from '../../models/persona';
@Component({
  selector: 'app-gestor-persones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestor-persones.component.html',
  styleUrls: ['./gestor-persones.component.css']
})
export class GestorPersonesComponent {
// Array per emmagatzemar les persones
  persones: Persona[] = [];
// Objecte persona buida per al formulari
  novaPersona: Persona = new Persona();

  // Mètode per afegir una persona
  agregarPersona() {
// Validació bàsica
    if (this.novaPersona.nom.trim() === '' ||
      this.novaPersona.edat <= 0 ||
      this.novaPersona.email.trim() === '') {
      alert('Si us plau, omple tots els camps correctament');
      return;
    }
// Afegir nova persona al array
    this.persones.push(
      new Persona(
        this.novaPersona.nom,
        this.novaPersona.edat,
        this.novaPersona.email
      )
    );

// Netejar el formulari
    this.novaPersona = new Persona();

  }
// Mètode per eliminar una persona
  eliminarPersona(index: number) {
    this.persones.splice(index, 1);
  }
}
