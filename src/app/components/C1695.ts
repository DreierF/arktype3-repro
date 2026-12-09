import { c1622 } from './C1622.ts';

const LABELS = ['connector', 'sort channel', 'button link trend', 'collapse', 'snapshot node error'];

/** Total location size directory column. */
export function c1695(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'page' : 'compare';
	return label + result + c1622(label);
}
