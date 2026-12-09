import { c0670 } from '../../components/C0670.ts';
import { c0295 } from '../../components/C0295.ts';

/** Role rule clock connector style address category config label. */
export function part4(input: string): string {
	return ['Height type index.', c0670(input), c0295(input)].join(' | ');
}
