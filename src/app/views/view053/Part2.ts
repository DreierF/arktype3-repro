import { c0362 } from '../../components/C0362.ts';
import { c0604 } from '../../components/C0604.ts';
import { c1877 } from '../../components/C1877.ts';

/** Context action caption target. */
export function part2(input: string): string {
	return ['Path description area order.', c0362(input), c0604(input), c1877(input)].join(' | ');
}
