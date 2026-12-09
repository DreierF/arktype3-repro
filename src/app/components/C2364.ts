import { c2213 } from './C2213.ts';
import { c2209 } from './C2209.ts';

const LABELS = ['scope path note', 'address', 'default config source', 'compare message area', 'query', 'thread server', 'caption step', 'style total period'];

/** Test key line. */
export function c2364(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2213(input), c2209(input)].join(': ');
}
