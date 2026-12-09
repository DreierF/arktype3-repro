import { c1702 } from '../../components/C1702.ts';
import { c2749 } from '../../components/C2749.ts';
import { c2160 } from '../../components/C2160.ts';

/** Page path change key report row. */
export function part9(input: string): string {
	return ['Row category source default release style request.', c1702(input), c2749(input), c2160(input)].join('\n');
}
