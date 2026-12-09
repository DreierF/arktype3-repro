import { c2779 } from './C2779.ts';
import { c2843 } from './C2843.ts';

const LABELS = ['event category alert', 'connector', 'cache line', 'health plugin disabled', 'test'];

/** Loading property scope model table. */
export function c2916(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2779(input), c2843(result)].join(' ');
}
