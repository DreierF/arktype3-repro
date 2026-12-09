import { c1993 } from './C1993.ts';
import { c2106 } from './C2106.ts';

const LABELS = ['property', 'revision header', 'menu owner', 'level flag', 'account', 'score'];

/** State unit version. */
export function c2151(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 32 ? 'label' : 'line';
	return label + result + c1993(input) + c2106(result);
}
