import { describe, expectTypeOf, it } from 'vitest';
import type { ConfigInstance } from '../../dist/index';

declare const config: ConfigInstance<{ server: { port: number } }>;

describe('published types', function () {
  it('should type config.get by the schema even when no @types are auto-loaded', function () {
    expectTypeOf(config.get('server.port')).not.toBeAny();
    expectTypeOf(config.get('server.port')).toEqualTypeOf<number>();
  });
});
