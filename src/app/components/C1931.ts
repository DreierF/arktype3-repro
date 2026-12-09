import { c1849 } from './C1849.ts';
import { c1835 } from './C1835.ts';
import { c1733 } from './C1733.ts';

const LABELS = ['log data key', 'flag', 'identifier', 'property', 'info marker', 'progress search', 'disabled', 'target language', 'input remark canvas', 'component', 'item icon'];

/** Identifier range limit text album element diff. */
export function c1931(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 21 ? 'account' : 'spark';
	return label + result + c1849(label) + c1835(result.slice(1)) + c1733(result.slice(1));
}
