import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

// Valida existência, tipo MIME e limite de 2MB do arquivo recebido via Multer
@Injectable()
export class FileValidationPipe implements PipeTransform {
  transform(file: Express.Multer.File) {
    // Bloqueia requisição se nenhum arquivo foi anexado ao campo esperado
    if (!file) {
      throw new BadRequestException('Nenhum arquivo foi enviado.');
    }

    // Verifica se o mimetype do arquivo está entre os formatos permitidos
    if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
      throw new BadRequestException(
        `Tipo de arquivo é inválido. Permitidos: ${['image/png', 'image/jpg'].join(', ')}`,
      );
    }

    // Limita o tamanho do arquivo em 2 MB (2 * 1024 * 1024 bytes)
    if (file.size > 2 * 1024 * 1024) {
      throw new BadRequestException(
        'O arquivo excede o tamanho máximo permitido de 2MB',
      );
    }

    return file;
  }
}
