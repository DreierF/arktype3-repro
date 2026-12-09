import { c0264 } from './C0264.ts';
import { c0337 } from './C0337.ts';

const LABELS = ['data diff clock', 'level exterior channel', 'update', 'row tree branch'];

/** Size chart order location spark. */
export function c0395(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'child' : 'party';
	return label + result + c0264(result.slice(1)) + c0337(result);
}
