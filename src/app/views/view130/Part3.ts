import { c1394 } from '../../components/C1394.ts';
import { c1095 } from '../../components/C1095.ts';

/** Title file code node reason change event button. */
export function part3(input: string): string {
	return ['Export asset channel.', c1394(input), c1095(input)].join(' ');
}
