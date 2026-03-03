import { Component, OnInit } from '@angular/core';
import { JardinChaimaService } from '../../services/jardin-chaima.service';
import { JardinChaima } from '../../models/jardin-chaima.model';

@Component({
  selector: 'app-list-jardin-chaima',
  templateUrl: './list-jardin-chaima.component.html'
})
export class ListJardinChaimaComponent implements OnInit {
  jardins: JardinChaima[] = [];

  constructor(private service: JardinChaimaService) {}

  ngOnInit(): void {
    this.loadJardins();
  }

  loadJardins() {
    this.service.getAllJardinsChaima().subscribe(j => this.jardins = j);
  }

  delete(id: string) {
    this.service.deleteJardinChaima(id).subscribe(() => this.loadJardins());
  }
}