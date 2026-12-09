import { LoggingInterceptor } from './logging.interceptor';

describe('LoginInterceptor', () => {
  it('should be defined', () => {
    expect(new LoggingInterceptor()).toBeDefined();
  });
});
