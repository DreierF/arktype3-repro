import { c0660 } from './C0660.ts';

const LABELS = ['editor step', 'role dialog depth', 'party', 'event method', 'level', 'progress height user', 'search', 'template target dashboard', 'filter option baseline'];

/** Name filter name stage. */
export function c0676(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0660(result)].join(' ');
}
