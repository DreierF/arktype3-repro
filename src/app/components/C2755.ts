import { c2639 } from './C2639.ts';
import { c2692 } from './C2692.ts';
import { c2569 } from './C2569.ts';

const LABELS = ['history version target', 'check', 'version layout thread', 'item', 'node party', 'collapse duration', 'toggle format'];

/** Branch target role pattern log tag context. */
export function c2755(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 28 ? 'property' : 'severity';
	return label + result + c2639(result.slice(1)) + c2692(result) + c2569(result.slice(1));
}
