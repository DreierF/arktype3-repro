import { c1358 } from './C1358.ts';

const LABELS = ['model text name', 'width session', 'menu', 'info text', 'group event active', 'code', 'alert date', 'uptake clock stage', 'list account', 'scope entry severity', 'file', 'document'];

/** Header error menu cache default duration check input. */
export function c1548(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1358(input)].join('/');
}
