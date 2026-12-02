import { Test, TestingModule } from '@nestjs/testing';
import { PaymentService } from './payment.service';
import { describe, beforeEach, it, expect } from '@jest/globals';

describe('PaymentService', () => {
  let service: PaymentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaymentService],
    }).compile();

    service = module.get<PaymentService>(PaymentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
