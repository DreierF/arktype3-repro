import { c2717 } from './C2717.ts';

const LABELS = ['bundle range stage', 'percent type', 'folder', 'pattern', 'event', 'title content category', 'language uptake', 'compare', 'identifier order'];

/** Severity button order album total summary user range. */
export function c2796(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2717(label)].join(' ');
}
