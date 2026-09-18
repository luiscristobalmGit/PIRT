import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'separarCamelCase',
  standalone: false
})
export class SepararCamelCasePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    
    // Primero reemplazar underscores y guiones
    let result = value.replace(/[_-]/g, ' ');
    
    // Separar camelCase y PascalCase
    result = result
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
      .trim();
    
    // Capitalizar primera letra de cada palabra
    result = result.replace(/\b\w/g, char => char.toUpperCase());
    
    // Casos especiales
    result = result
      .replace(/\bId\b/g, 'ID')
      .replace(/\bSp\b/g, 'SP')
      .replace(/\bCrud\b/g, 'CRUD')
      .replace(/\bApi\b/g, 'API');
    
    return result;
  }
}