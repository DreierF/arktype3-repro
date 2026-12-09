import { c1976 } from './C1976.ts';

const LABELS = ['page', 'entry view compare', 'asset', 'query', 'version', 'expand location', 'health', 'header score revision', 'stage'];

/** Anchor export component period anchor export progress. */
export function c2160(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1976(result)].join('-');
}
