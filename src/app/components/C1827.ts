import { c1738 } from './C1738.ts';

const LABELS = ['scope position', 'source exterior', 'account thread', 'table', 'severity thread', 'depth change', 'archive'];

/** Revision note value. */
export function c1827(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'text' : 'toggle';
	return label + result + c1738(label);
}
