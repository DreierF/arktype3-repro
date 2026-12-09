import { c1627 } from './C1627.ts';

const LABELS = ['chart scope', 'location node name', 'text review status', 'marker exterior record'];

/** Condition step code directory. */
export function c1683(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 39 ? 'party' : 'info';
	return label + result + c1627(label);
}
