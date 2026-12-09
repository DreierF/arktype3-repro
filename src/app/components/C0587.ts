import { c0392 } from './C0392.ts';

const LABELS = ['document cache label', 'added', 'order line chart', 'note section', 'method unit', 'search tag history', 'property chart album'];

/** User version panel user. */
export function c0587(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 22 ? 'sort' : 'entry';
	return label + result + c0392(result.slice(1));
}
