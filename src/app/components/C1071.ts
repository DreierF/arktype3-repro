import { c0883 } from './C0883.ts';
import { c1020 } from './C1020.ts';
import { c1053 } from './C1053.ts';

const LABELS = ['record exterior dependency', 'preview view', 'query event project', 'diff', 'release input snapshot', 'caption event result'];

/** Location clock address. */
export function c1071(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 33 ? 'account' : 'row';
	return label + result + c0883(result.slice(1)) + c1020(result.slice(1)) + c1053(label);
}
