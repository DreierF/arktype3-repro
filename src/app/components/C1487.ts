import { c1391 } from './C1391.ts';
import { c1400 } from './C1400.ts';

const LABELS = ['stage data', 'width comment', 'loading header marker', 'property total origin', 'height'];

/** Badge panel detail menu area code empty clock. */
export function c1487(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'file' : 'preview';
	return label + result + c1391(result) + c1400(result);
}
