import { c2378 } from './C2378.ts';
import { c2534 } from './C2534.ts';
import { c2397 } from './C2397.ts';

const LABELS = ['node type', 'state', 'stage history', 'warning disabled', 'method', 'active title', 'module cache', 'editor format'];

/** Date detail height query type diff. */
export function c2563(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 11 ? 'filter' : 'content';
	return label + result + c2378(label) + c2534(label) + c2397(label);
}
