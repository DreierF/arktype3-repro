import { c0790 } from './C0790.ts';

const LABELS = ['diff position change', 'summary log', 'message caption', 'date key page', 'location style', 'format'];

/** Type page option width path widget author review. */
export function c0911(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'rating' : 'selection';
	return label + result + c0790(input);
}
