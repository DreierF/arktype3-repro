import { c2719 } from './C2719.ts';

const LABELS = ['note issue', 'task type remark', 'rating scope code', 'error count', 'summary hidden created', 'health folder', 'server index document'];

/** Duration height header rule. */
export function c2839(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'table' : 'code';
	return label + result + c2719(label);
}
