import { TestBed } from '@angular/core/testing';

import { JardinChaimaService } from './jardin-chaima.service';

describe('JardinChaimaService', () => {
  let service: JardinChaimaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JardinChaimaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
