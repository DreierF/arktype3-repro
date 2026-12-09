import { c2331 } from './C2331.ts';
import { c2146 } from './C2146.ts';
import { c2171 } from './C2171.ts';

const LABELS = ['dialog badge tooltip', 'field created', 'test format', 'connector project', 'diff disabled', 'log', 'document item', 'import'];

/** Field diff empty tag title preview. */
export function c2336(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2331(label), c2146(label), c2171(label)].join('-');
}
