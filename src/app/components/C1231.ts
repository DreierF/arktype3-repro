import { c1076 } from './C1076.ts';
import { c1159 } from './C1159.ts';

const LABELS = ['collapse count', 'review', 'change', 'update language', 'expand message template', 'log config', 'mode', 'error', 'clock', 'chart error', 'token import', 'value title'];

/** Log loading state. */
export function c1231(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'snapshot' : 'date';
	return label + result + c1076(label) + c1159(result.slice(1));
}
