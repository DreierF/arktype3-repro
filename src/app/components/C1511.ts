import { c1432 } from './C1432.ts';
import { c1427 } from './C1427.ts';

const LABELS = ['menu language', 'event', 'entry width', 'review table', 'collapse', 'project collapse', 'step message search', 'node revision'];

/** Selection message content unit state. */
export function c1511(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'node' : 'limit';
	return label + result + c1432(input) + c1427(result.slice(1));
}
