import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListJardinChaimaComponent } from './list-jardin-chaima.component';

describe('ListJardinChaimaComponent', () => {
  let component: ListJardinChaimaComponent;
  let fixture: ComponentFixture<ListJardinChaimaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListJardinChaimaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListJardinChaimaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
