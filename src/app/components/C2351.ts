import { c2234 } from './C2234.ts';
import { c2241 } from './C2241.ts';
import { c2224 } from './C2224.ts';

const LABELS = ['path', 'check', 'badge list flag', 'index', 'issue scope', 'source', 'item view', 'revision column', 'source label request'];

/** Update document error session user task view page content. */
export function c2351(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'table' : 'format';
	return label + result + c2234(input) + c2241(result.slice(1)) + c2224(input);
}
