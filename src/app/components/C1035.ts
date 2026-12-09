import { c0921 } from './C0921.ts';

const LABELS = ['value', 'icon badge', 'child user', 'dialog pattern result', 'time config', 'limit flag', 'tag text position'];

/** Version entry channel template language layout item. */
export function c1035(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 37 ? 'rule' : 'hidden';
	return label + result + c0921(result.slice(1));
}
