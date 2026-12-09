import { c2183 } from '../../components/C2183.ts';
import { c0892 } from '../../components/C0892.ts';
import { c0700 } from '../../components/C0700.ts';

/** Location health file. */
export function part1(input: string): string {
	return ['Source location total list.', c2183(input), c0892(input), c0700(input)].join('\n');
}
