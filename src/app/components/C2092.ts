import { c1960 } from './C1960.ts';
import { c1985 } from './C1985.ts';

const LABELS = ['selection location identifier', 'trend test period', 'figure log review', 'module group template', 'import', 'view default position', 'update baseline', 'tree widget'];

/** Status cover level layout. */
export function c2092(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1960(label), c1985(input)].join('/');
}
