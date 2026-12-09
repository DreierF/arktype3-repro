import { c1300 } from '../../components/C1300.ts';
import { c2578 } from '../../components/C2578.ts';
import { c0405 } from '../../components/C0405.ts';

/** Level input loading. */
export function part7(input: string): string {
	return ['Tooltip component error severity origin figure.', c1300(input), c2578(input), c0405(input)].join(' | ');
}
