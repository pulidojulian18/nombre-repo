import { Component } from '@angular/core';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.page.html',
  styleUrls: ['./formulario.page.scss'],
})
export class FormularioPage {
  usuario = { nombre: '', correo: '', mensaje: '' };

  enviarDatos() {
    console.log('Datos enviados:', this.usuario);
    alert('Formulario enviado correctamente');
  }
}
