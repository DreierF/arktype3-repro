import { c2035 } from '../../components/C2035.ts';
import { c1587 } from '../../components/C1587.ts';
import { c0865 } from '../../components/C0865.ts';
import { c2930 } from '../../components/C2930.ts';

/** Target version option asset caption file request style. */
export function part2(input: string): string {
	return ['Record location file template bundle.', c2035(input), c1587(input), c0865(input), c2930(input)].join(' | ');
}
