import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleCase',
  standalone: false,
  pure:true
})
export class TitleCasePipe implements PipeTransform {

  transform(value) {
    if(!value) return null;
    return value.toString().toLowerCase().split(' ').filter(Boolean).map((w)=>w[0].toLocaleUpperCase() + w.slice(1).join(' '))
  }

}
