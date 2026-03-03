import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JardinChaimaService } from '../../services/jardin-chaima.service';

@Component({
  selector: 'app-modifier-jardin-chaima',
  templateUrl: './modifier-jardin-chaima.component.html',
  styleUrls: ['./modifier-jardin-chaima.component.css']
})
export class ModifierJardinChaimaComponent implements OnInit {

  form!: FormGroup;
  id!: string;

  constructor(
    private fb: FormBuilder,
    private service: JardinChaimaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Récupérer l'id depuis l'URL
    this.id = this.route.snapshot.params['id'];

    // Initialiser le formulaire
    this.form = this.fb.group({
      id: [''],
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      surface: [0, [Validators.required, Validators.min(50)]],
      dateEntretien: ['', Validators.required],
      statut: [false]
    });

    // Charger les données du jardin pour préremplir le formulaire
    this.service.getJardinChaimaById(this.id).subscribe({
      next: (jardin) => this.form.patchValue(jardin),
      error: (err) => console.error("Erreur lors du chargement :", err)
    });
  }

  update(): void {
    if (this.form.invalid) {
      console.log("Formulaire invalide !");
      return;
    }

    this.service.updateJardinChaima(this.id, this.form.value).subscribe({
      next: () => this.router.navigate(['/list-jardin-chaima']),
      error: (err) => console.error("Erreur lors de la mise à jour :", err)
    });
  }
}