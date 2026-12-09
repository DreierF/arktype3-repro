import { c0027 } from './C0027.ts';
import { c0079 } from './C0079.ts';
import { c0121 } from './C0121.ts';

const LABELS = ['toggle method format', 'search', 'section summary unit', 'entry clock title', 'file score', 'item', 'summary layout width', 'diff template request'];

/** Uptake review check comment link rating level. */
export function c0187(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'import' : 'action';
	return label + result + c0027(input) + c0079(result) + c0121(result);
}
