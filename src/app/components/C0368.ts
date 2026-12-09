import { c0354 } from './C0354.ts';

const LABELS = ['sort user', 'component', 'width index', 'sort', 'error version path', 'compare setting'];

/** Rating user unit annotation archive. */
export function c0368(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0354(result)].join('/');
}
