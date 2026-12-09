import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

// Valida existência, tipos MIME permitidos e tamanho máximo configurável do arquivo
@Injectable()
export class FileValidationPipe implements PipeTransform {
  constructor(
    private readonly allowedMimeTypes: string[] = [],
    private readonly maxSize: number = 2 * 1024 * 1024,
  ) {}
  transform(file: Express.Multer.File) {
    // Bloqueia requisição se nenhum arquivo foi anexado ao campo esperado
    if (!file) {
      throw new BadRequestException('Nenhum arquivo foi enviado.');
    }

    // Verifica se o mimetype do arquivo está na lista configurada para a instância
    if (!this.allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        `Tipo de arquivo é inválido. Permitidos: ${this.allowedMimeTypes.join(', ')}`,
      );
    }

    // Compara o tamanho em bytes contra o limite máximo configurado em maxSize
    if (file.size > this.maxSize) {
      throw new BadRequestException(
        `O arquivo excede o tamanho máximo permitido de ${this.maxSize / 1024 / 1024}MB`,
      );
    }

    return file;
  }
}
