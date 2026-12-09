import { c2661 } from '../../components/C2661.ts';
import { c0027 } from '../../components/C0027.ts';
import { c2106 } from '../../components/C2106.ts';
import { c1043 } from '../../components/C1043.ts';

/** Dialog line detail duration link cache. */
export function part10(input: string): string {
	return ['Profile request time spark.', c2661(input), c0027(input), c2106(input), c1043(input)].join(' | ');
}
