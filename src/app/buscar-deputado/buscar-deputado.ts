import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { DeputadoService } from '../../deputados.service';

@Component({
  selector: 'app-buscar-deputado',
  templateUrl: './buscar-deputado.component.html',
  styleUrls: ['./buscar-deputado.component.css']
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
