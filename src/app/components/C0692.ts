import { c0563 } from './C0563.ts';
import { c0509 } from './C0509.ts';
import { c0632 } from './C0632.ts';

const LABELS = ['width item baseline', 'user size', 'directory', 'order component language', 'progress change list'];

/** Info check clock result. */
export function c0692(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0563(result), c0509(label), c0632(result)].join(' ');
}
