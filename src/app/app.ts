import { Component } from '@angular/core';
import { BuscarDeputadoComponent } from './buscar-deputado/buscar-deputado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BuscarDeputadoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
