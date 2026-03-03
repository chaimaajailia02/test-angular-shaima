import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailJardinChaimaComponent } from './detail-jardin-chaima.component';

describe('DetailJardinChaimaComponent', () => {
  let component: DetailJardinChaimaComponent;
  let fixture: ComponentFixture<DetailJardinChaimaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailJardinChaimaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailJardinChaimaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
