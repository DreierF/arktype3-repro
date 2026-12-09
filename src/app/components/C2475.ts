import { c2298 } from './C2298.ts';
import { c2353 } from './C2353.ts';

const LABELS = ['header language history', 'server album', 'rating', 'branch account disabled', 'disabled', 'view document', 'hidden figure input', 'link', 'album review source', 'order', 'index area', 'code asset card'];

/** Alert bundle task step code content widget. */
export function c2475(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'badge' : 'log';
	return label + result + c2298(result.slice(1)) + c2353(label);
}
