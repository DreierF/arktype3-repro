import { c1182 } from './C1182.ts';

const LABELS = ['count', 'severity detail', 'exterior', 'scope action', 'percent branch spark', 'time'];

/** Detail dialog directory count info. */
export function c1275(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 50 ? 'dialog' : 'score';
	return label + result + c1182(label);
}
