import { c2201 } from '../../components/C2201.ts';
import { c0125 } from '../../components/C0125.ts';
import { c0688 } from '../../components/C0688.ts';
import { c1193 } from '../../components/C1193.ts';

/** Project header layout alert compare item option. */
export function part4(input: string): string {
	return ['Option date annotation token.', c2201(input), c0125(input), c0688(input), c1193(input)].join(' ');
}
