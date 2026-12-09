import { c2944 } from '../../components/C2944.ts';
import { c2579 } from '../../components/C2579.ts';
import { c2785 } from '../../components/C2785.ts';
import { c0354 } from '../../components/C0354.ts';

/** Button directory node. */
export function part9(input: string): string {
	return ['Info note line rule index archive author.', c2944(input), c2579(input), c2785(input), c0354(input)].join('\n');
}
