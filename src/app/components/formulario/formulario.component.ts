import { Component, EventEmitter, OnInit, Output } from '@angular/core';
@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {
  @Output() parametrosSeleccionados = new EventEmitter<any>();
  categoriaSeleccionada = 'business';
  paisesSeleccionados = 'us';
  categorias: any[] = [
    {value: 'general', nombre: 'General'},
    {value: 'business', nombre: 'Negocios'},
    {value: 'entertaiment', nombre: 'Entretenimiento'},
    {value: 'health', nombre: 'Salud'},
    {value: 'sciencie', nombre: 'Ciencia'},
    {value: 'sports', nombre: 'Deportes'},
    {value: 'technology', nombre: 'Tecnologia'},
  ];
  paises: any[] = [
    {value: 'mx', nombre: 'Mexico'},
    {value: 'us', nombre: 'Estados Unidos'},
    {value: 'br', nombre: 'Brasil'},
    {value: 'fr', nombre: 'Francia'},
    {value: 'hu', nombre: 'Hungria'},
    {value: 'gb', nombre: 'Reino Unido'},
    {value: 'ar', nombre: 'Argentina'}, 
  ];
  constructor() { }
  ngOnInit(): void {
  }
  buscarNoticia():void {
    // console.log(this.categoriaSeleccionada);
    // console.log(this.paisesSeleccionados);
    const PARAMETROS = {
      categoria: this.categoriaSeleccionada,
      pais: this.paisesSeleccionados,
    }
    this.parametrosSeleccionados.emit(PARAMETROS);
  }
}
