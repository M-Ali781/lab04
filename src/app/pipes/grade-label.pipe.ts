import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gradeLabel',
  standalone: true
})
export class GradeLabelPipe implements PipeTransform {
  transform(value: number): string {
    if (value >= 18) return 'Excellent';
    if (value >= 14) return 'Bien';
    if (value >= 10) return 'Passable';
    return 'Échec';
  }
}
