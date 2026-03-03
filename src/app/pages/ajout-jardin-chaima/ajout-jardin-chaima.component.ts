import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JardinChaimaService } from '../../services/jardin-chaima.service';
import { JardinChaima } from '../../models/jardin-chaima.model';

@Component({
  selector: 'app-ajout-jardin-chaima',
  templateUrl: './ajout-jardin-chaima.component.html',
  styleUrls: ['./ajout-jardin-chaima.component.css']
})
export class AjoutJardinChaimaComponent implements OnInit {

  form!: FormGroup; // On utilisera ngOnInit pour l'initialiser

  constructor(
    private fb: FormBuilder,
    private service: JardinChaimaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [''],
      adresse: ['', [Validators.required, Validators.minLength(5)]], // validation min 5
      surface: [0, [Validators.required, Validators.min(50)]],       // validation min 50
      dateEntretien: ['', Validators.required],
      statut: [false]
    });
  }

  save(): void {
    if (this.form.invalid) {
      // Optionnel : afficher un message d'erreur
      console.log("Formulaire invalide !");
      return;
    }

    const jardin: JardinChaima = this.form.value;
    this.service.addJardinChaima(jardin).subscribe({
      next: () => this.router.navigate(['/list-jardin-chaima']),
      error: (err) => console.error("Erreur lors de l'ajout :", err)
    });
  }
}