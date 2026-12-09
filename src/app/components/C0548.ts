import { c0504 } from './C0504.ts';
import { c0409 } from './C0409.ts';

const LABELS = ['code', 'project', 'folder trend', 'option', 'review filter', 'layout editor context', 'step model', 'model', 'loading index', 'target tag'];

/** Default badge dependency score token child condition icon. */
export function c0548(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0504(result), c0409(result)].join(' ');
}
