import { Injectable } from '@angular/core';
import { Formation, FORMATIONS } from '../models/formation.model';

@Injectable({ providedIn: 'root' })
export class FormationService {
  private readonly formations: Formation[] = FORMATIONS;

  getAll(): Formation[] {
    return this.formations;
  }

  getById(id: number): Formation | undefined {
    return this.formations.find(f => f.id === id);
  }
}
