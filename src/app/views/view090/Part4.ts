import { c2828 } from '../../components/C2828.ts';
import { c2561 } from '../../components/C2561.ts';
import { c2632 } from '../../components/C2632.ts';

/** Origin log source baseline value. */
export function part4(input: string): string {
	return ['Comment compare pattern.', c2828(input), c2561(input), c2632(input)].join(' | ');
}
