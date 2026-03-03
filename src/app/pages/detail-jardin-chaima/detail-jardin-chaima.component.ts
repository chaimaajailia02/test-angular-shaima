import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JardinChaimaService } from '../../services/jardin-chaima.service';
import { JardinChaima } from '../../models/jardin-chaima.model';

@Component({
  selector: 'app-detail-jardin-chaima',
  templateUrl: './detail-jardin-chaima.component.html',
  styleUrls: ['./detail-jardin-chaima.component.css']
})
export class DetailJardinChaimaComponent implements OnInit {

  jardin!: JardinChaima;

  constructor(
    private service: JardinChaimaService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    console.log(id);
    
    this.service.getJardinChaimaById(id).subscribe({
      next: (jardin) => this.jardin = jardin,
      error: (err) => console.error("Erreur lors du chargement :", err)
    });
  }
}