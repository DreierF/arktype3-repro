import { c1274 } from './C1274.ts';

const LABELS = ['expand code size', 'width', 'size disabled', 'format scope', 'row setting owner', 'range', 'panel'];

/** Index test build. */
export function c1368(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1274(result)].join('-');
}
