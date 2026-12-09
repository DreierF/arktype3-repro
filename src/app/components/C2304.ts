import { c2244 } from './C2244.ts';

const LABELS = ['menu build', 'scope asset', 'update selection compare', 'import', 'layout clock update', 'hidden clock query', 'list identifier summary', 'page plugin'];

/** Duration description row panel detail setting level field link. */
export function c2304(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2244(input)].join(': ');
}
