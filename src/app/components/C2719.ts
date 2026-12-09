import { c2658 } from './C2658.ts';

const LABELS = ['album item diff', 'entry canvas server', 'model property', 'limit', 'action', 'text state', 'result release dialog', 'figure', 'condition', 'mode', 'total channel style'];

/** Event caption canvas config dashboard setting setting link. */
export function c2719(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'import' : 'figure';
	return label + result + c2658(result.slice(1));
}
