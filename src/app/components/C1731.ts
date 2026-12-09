import { c1556 } from './C1556.ts';
import { c1641 } from './C1641.ts';

const LABELS = ['server', 'title label', 'field', 'history', 'profile', 'percent', 'total plugin'];

/** Info review dashboard rule time title. */
export function c1731(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 43 ? 'step' : 'widget';
	return label + result + c1556(result) + c1641(input);
}
