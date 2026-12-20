import type { ConfigInstance } from '../../dist/index';

type IsAny<T> = 0 extends 1 & T ? true : false;
type Expect<T extends true> = T;

type Port = ReturnType<typeof config.get<'server.port'>>;

export declare const config: ConfigInstance<{ server: { port: number } }>;
export type PortIsNotAny = Expect<IsAny<Port> extends false ? true : false>;
export type PortIsNumber = Expect<Port extends number ? true : false>;
