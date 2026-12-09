import { c0373 } from '../../components/C0373.ts';
import { c1488 } from '../../components/C1488.ts';
import { c1015 } from '../../components/C1015.ts';

/** Pattern dependency entry project. */
export function part7(input: string): string {
	return ['Description server list list document update.', c0373(input), c1488(input), c1015(input)].join(' | ');
}
