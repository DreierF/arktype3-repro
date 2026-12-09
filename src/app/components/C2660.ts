import { c2629 } from './C2629.ts';

const LABELS = ['event', 'key', 'message', 'name', 'content', 'type', 'bundle field annotation', 'key key', 'profile dialog progress', 'node', 'view item cover', 'party disabled diff'];

/** Channel range height. */
export function c2660(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2629(label)].join(': ');
}
