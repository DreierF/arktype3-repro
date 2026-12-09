import { c2164 } from '../../components/C2164.ts';
import { c2243 } from '../../components/C2243.ts';

/** User language progress. */
export function part4(input: string): string {
	return ['Branch table connector header unit status step index.', c2164(input), c2243(input)].join(' | ');
}
