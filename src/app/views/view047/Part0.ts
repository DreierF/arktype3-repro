import { c0114 } from '../../components/C0114.ts';
import { c0749 } from '../../components/C0749.ts';
import { c1912 } from '../../components/C1912.ts';
import { c1585 } from '../../components/C1585.ts';

/** Code name row. */
export function part0(input: string): string {
	return ['Unit card flag.', c0114(input), c0749(input), c1912(input), c1585(input)].join(' ');
}
