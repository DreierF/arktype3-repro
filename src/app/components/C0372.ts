import { c0338 } from './C0338.ts';

const LABELS = ['height', 'asset owner import', 'rule', 'reason condition', 'marker page address', 'language', 'area score created', 'meter', 'document stage', 'trend', 'unit content'];

/** Active category element position period element project release. */
export function c0372(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0338(input)].join('-');
}
