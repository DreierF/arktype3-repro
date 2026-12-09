import { c1687 } from '../../components/C1687.ts';
import { c0379 } from '../../components/C0379.ts';

/** Severity test depth pattern summary component. */
export function part8(input: string): string {
	return ['Request state empty.', c1687(input), c0379(input)].join(' ');
}
