export class Persona {
  nom: string;
  edat: number;
  email: string;
  constructor(nombre: string = '', edad: number = 0, email: string = '') {
    this.nom = nombre;
    this.edat = edad;
    this.email = email;
  }
}
