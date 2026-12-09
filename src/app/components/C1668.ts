import { c1619 } from './C1619.ts';
import { c1566 } from './C1566.ts';
import { c1502 } from './C1502.ts';

const LABELS = ['archive', 'record version', 'badge spark', 'status cache stage', 'data', 'setting preview', 'count hidden step', 'query asset', 'warning pattern', 'location hidden', 'context', 'update'];

/** Step channel level clock folder reason item cache. */
export function c1668(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1619(label), c1566(input), c1502(result.slice(1))].join('/');
}
