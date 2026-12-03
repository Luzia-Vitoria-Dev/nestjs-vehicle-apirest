import {
  HttpException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

// @Injectable() permite que o pipe seja instanciado/gerenciado pelo Nest.js
// PipeTransform exige a implementação do método transform(value, metadata?)
@Injectable()
export class CurrencyPipe implements PipeTransform {
  // Recebe locale e currency no construtor com valores padrão para pt-BR / BRL
  constructor(
    private readonly locale: string = 'pt-BR',
    private readonly currency: string = 'BRL',
  ) {}

  transform(value: any) {
    console.log('Dentro do Pipe: ', value);

    // Converte string no padrão pt-BR (ex.: "95.000,00") para número antes de formatar
    if (typeof value === 'string') {
      // TODO: Converter para number e aplicar máscara monetária
      const numericValue = value.replace('.', '').replace(',', '.');

      const parsedValue = parseFloat(numericValue);

      if (isNaN(parsedValue)) {
        throw new HttpException(
          `Não foi possível aplicar máscara monetária ao valor: ${value}`,
          HttpStatus.BAD_REQUEST,
        );
      }

      return this.format(parsedValue);
    }

    // Formata diretamente caso o valor já chegue como number
    if (typeof value === 'number') {
      // TODO: Aplicar máscara monetária
      return this.format(value);
    }

    // Lança 400 Bad Request para tipos ou valores inválidos
    throw new HttpException(
      `Não foi possível aplicar máscara monetária ao valor: ${value}`,
      HttpStatus.BAD_REQUEST,
    );
  }

  // Usa os parâmetros configurados no construtor para formatar a moeda
  private format(value: number): string {
    return Intl.NumberFormat(this.locale, {
      style: 'currency',
      currency: this.currency,
    }).format(value);
  }
}
