import { c2227 } from './C2227.ts';
import { c2202 } from './C2202.ts';
import { c2107 } from './C2107.ts';

const LABELS = ['percent width score', 'period', 'directory name source', 'session unit thread', 'height total active', 'stage', 'level issue header', 'node disabled', 'empty health', 'owner step preview'];

/** Preview status method level description reason. */
export function c2307(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 17 ? 'query' : 'detail';
	return label + result + c2227(input) + c2202(input) + c2107(input);
}
