import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { DeputadoService } from '../model/deputado-service.service';

@Component({
  selector: 'app-buscar-deputado',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './buscar-deputado.html',
  styleUrls: ['./buscar-deputado.css']
})
export class BuscarDeputadoComponent {
  deputados: any[] = [];
  carregando = false;
  erro = '';

  form: any;

  constructor(private fb: FormBuilder, private deputadoService: DeputadoService) {
    this.form = this.fb.group({
      partido: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  buscar() {
    this.erro = '';
    if (this.form.invalid) {
      this.erro = 'Digite uma sigla de partido válida (mínimo 2 letras).';
      return;
    }

    const partido = this.form.value.partido!;
    this.carregando = true;

    this.deputadoService.buscarPorPartido(partido).subscribe({
      next: (res) => {
        this.deputados = res.dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Erro ao buscar deputados.';
        this.carregando = false;
      }
    });
  }
}
