import { c0165 } from './C0165.ts';
import { c0188 } from './C0188.ts';

const LABELS = ['description', 'role scope', 'position default preview', 'label release', 'format element history', 'update header version', 'type data document', 'value percent', 'position level default', 'issue review'];

/** Reason uptake menu template test request language document size. */
export function c0336(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0165(label), c0188(label)].join('-');
}
