import { c0622 } from './C0622.ts';
import { c0762 } from './C0762.ts';
import { c0700 } from './C0700.ts';

const LABELS = ['config', 'issue', 'category', 'version', 'meter progress dashboard', 'tree flag annotation', 'progress author health', 'order icon branch', 'dialog', 'depth template author'];

/** Diff condition row editor option. */
export function c0804(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0622(label), c0762(label), c0700(input)].join('-');
}
