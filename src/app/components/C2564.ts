import { c2399 } from './C2399.ts';

const LABELS = ['component button album', 'action cover range', 'channel server', 'loading location event', 'setting detail path', 'count style log', 'size', 'pattern loading column', 'project', 'summary icon value', 'content'];

/** View export unit status trend import source row time. */
export function c2564(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2399(input)].join(': ');
}
