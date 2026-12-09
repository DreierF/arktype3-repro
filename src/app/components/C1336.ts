import { c1210 } from './C1210.ts';
import { c1193 } from './C1193.ts';
import { c1333 } from './C1333.ts';

const LABELS = ['page step component', 'method chart pattern', 'index', 'source bundle', 'level', 'count error dialog', 'export', 'task range', 'error baseline', 'config author', 'author', 'toggle result'];

/** Flag exterior time revision build folder project status description. */
export function c1336(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1210(label), c1193(label), c1333(result.slice(1))].join(': ');
}
