import { c1883 } from '../../components/C1883.ts';
import { c1180 } from '../../components/C1180.ts';
import { c0253 } from '../../components/C0253.ts';
import { c0779 } from '../../components/C0779.ts';

/** Collapse loading child source context header option. */
export function part8(input: string): string {
	return ['Album path log title path type token period.', c1883(input), c1180(input), c0253(input), c0779(input)].join(' | ');
}
