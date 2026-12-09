import { c1984 } from './C1984.ts';
import { c1908 } from './C1908.ts';

const LABELS = ['warning layout title', 'button warning', 'height check', 'asset task', 'marker snapshot stage', 'document alert health', 'summary channel', 'reason reason', 'key', 'test directory annotation', 'template', 'config'];

/** Rule condition module element test title filter request hidden. */
export function c2088(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1984(input), c1908(result.slice(1))].join(': ');
}
