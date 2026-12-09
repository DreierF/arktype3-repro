import { c0769 } from './C0769.ts';
import { c0757 } from './C0757.ts';

const LABELS = ['date', 'duration server', 'bundle', 'spark created', 'chart', 'collapse change total', 'archive limit change', 'column role', 'group limit link', 'percent state dependency'];

/** Step setting value. */
export function c0808(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0769(result.slice(1)), c0757(result.slice(1))].join(' ');
}
