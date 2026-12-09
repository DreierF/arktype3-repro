import { c0000 } from './C0000.ts';

const LABELS = ['height', 'setting', 'rule property', 'search', 'plugin title category', 'expand', 'canvas level', 'version', 'report directory', 'table', 'count album', 'table'];

/** Menu check channel data. */
export function c0051(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 22 ? 'icon' : 'option';
	return label + result + c0000(label);
}
