import { c2586 } from './C2586.ts';

const LABELS = ['snapshot', 'profile key', 'test anchor range', 'snapshot scope loading', 'range entry', 'server branch size', 'menu', 'log bundle', 'clock'];

/** Session selection stage title annotation action project child meter. */
export function c2588(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2586(input)].join('/');
}
