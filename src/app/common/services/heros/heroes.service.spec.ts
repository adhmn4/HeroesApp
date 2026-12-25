import {TestBed} from '@angular/core/testing';
import {firstValueFrom} from 'rxjs';

import {HeroesService} from './heroes.service';

describe('HeroesService', () => {
  let service: HeroesService;

  beforeEach(() => {
    service = TestBed.inject(HeroesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should find a hero by id', async () => {
    expect((await firstValueFrom(service.getHeroById(100024))).name).toBe('Richard Stallman');
    expect(await firstValueFrom(service.getHeroById(1))).toBeUndefined();
  });
});
