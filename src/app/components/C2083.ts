import { c1935 } from './C1935.ts';
import { c2073 } from './C2073.ts';

const LABELS = ['created import', 'collapse depth key', 'result condition', 'setting', 'severity', 'percent chart', 'parent version server', 'item spark tooltip', 'filter', 'profile content message', 'size'];

/** Created depth origin. */
export function c2083(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 32 ? 'count' : 'level';
	return label + result + c1935(label) + c2073(label);
}
