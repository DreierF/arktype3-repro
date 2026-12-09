import { c1097 } from '../../components/C1097.ts';
import { c1057 } from '../../components/C1057.ts';

/** Meter check category dialog. */
export function part7(input: string): string {
	return ['Event mode count identifier.', c1097(input), c1057(input)].join(' ');
}
