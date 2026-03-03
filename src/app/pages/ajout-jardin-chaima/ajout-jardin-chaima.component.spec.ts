import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutJardinChaimaComponent } from './ajout-jardin-chaima.component';

describe('AjoutJardinChaimaComponent', () => {
  let component: AjoutJardinChaimaComponent;
  let fixture: ComponentFixture<AjoutJardinChaimaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjoutJardinChaimaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutJardinChaimaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
