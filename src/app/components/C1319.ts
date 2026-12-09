import { c1262 } from './C1262.ts';
import { c1169 } from './C1169.ts';

const LABELS = ['context icon', 'time', 'default marker clock', 'dashboard loading', 'context view icon', 'header card review', 'account search role', 'figure result release', 'role row', 'parent', 'setting owner button'];

/** Meter exterior label rule collapse selection badge comment. */
export function c1319(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 19 ? 'issue' : 'annotation';
	return label + result + c1262(result.slice(1)) + c1169(result.slice(1));
}
