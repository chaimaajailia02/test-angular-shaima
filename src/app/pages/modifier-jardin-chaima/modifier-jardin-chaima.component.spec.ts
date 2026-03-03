import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierJardinChaimaComponent } from './modifier-jardin-chaima.component';

describe('ModifierJardinChaimaComponent', () => {
  let component: ModifierJardinChaimaComponent;
  let fixture: ComponentFixture<ModifierJardinChaimaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifierJardinChaimaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifierJardinChaimaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
