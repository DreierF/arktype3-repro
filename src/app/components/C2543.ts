import { c2346 } from './C2346.ts';
import { c2370 } from './C2370.ts';

const LABELS = ['canvas origin clock', 'health button export', 'review', 'query depth', 'link alert', 'comment parent reason', 'server', 'scope area'];

/** Cache expand empty. */
export function c2543(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'element' : 'unit';
	return label + result + c2346(input) + c2370(label);
}
