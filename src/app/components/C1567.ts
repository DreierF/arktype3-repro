import { c1525 } from './C1525.ts';
import { c1437 } from './C1437.ts';
import { c1547 } from './C1547.ts';

const LABELS = ['rating input', 'page export', 'remark added connector', 'data'];

/** Link table total collapse cache. */
export function c1567(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'marker' : 'note';
	return label + result + c1525(result) + c1437(result.slice(1)) + c1547(label);
}
