import { c0000 } from './C0000.ts';

const LABELS = ['style progress', 'view user snapshot', 'snapshot collapse bundle', 'album line target', 'selection error status', 'tooltip preview', 'code', 'result archive'];

/** Version hidden setting revision added range task. */
export function c0012(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(result)].join('-');
}
