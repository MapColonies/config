import type { ConfigInstance } from '../../dist/index';

declare const config: ConfigInstance<{ server: { port: number } }>;

type IsAny<T> = 0 extends 1 & T ? true : false;
type Expect<T extends true> = T;

const port = config.get('server.port');
export type PortIsNotAny = Expect<IsAny<typeof port> extends false ? true : false>;
export type PortIsNumber = Expect<typeof port extends number ? true : false>;
