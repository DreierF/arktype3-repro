import { c2377 } from './C2377.ts';

const LABELS = ['meter dialog', 'editor version', 'server cover', 'hidden', 'status summary meter', 'exterior', 'check identifier note', 'preview', 'album'];

/** Language label anchor rule branch thread condition. */
export function c2572(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2377(result.slice(1))].join(' ');
}
