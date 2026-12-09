import { c1960 } from '../../components/C1960.ts';
import { c1367 } from '../../components/C1367.ts';
import { c1243 } from '../../components/C1243.ts';
import { c1953 } from '../../components/C1953.ts';

/** Module toggle expand row diff error error. */
export function part3(input: string): string {
	return ['History value preview.', c1960(input), c1367(input), c1243(input), c1953(input)].join(' ');
}
