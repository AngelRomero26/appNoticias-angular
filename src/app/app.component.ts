import { Component } from '@angular/core';
import { NoticiaService } from './services/noticia.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'appNoticias';

  listaNoticias: any[] = [];
  loading = false;

  constructor(private noticiaService: NoticiaService ){

  }

  buscarNoticias(parametros: any) {
    //console.log('esto es el padre');
    this.loading = true;
    this.noticiaService.getNoticias(parametros).subscribe( data => {
      console.log(data);
      this.listaNoticias = data.articles;
      //console.log(this.listaNoticias);
      this.loading= false;
    }, error => {
      console.log(error);
      this.loading = false;
    });
    //console.log(parametros);

  }
}
