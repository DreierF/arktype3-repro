import { c1584 } from './C1584.ts';

const LABELS = ['area type path', 'time', 'bundle rating', 'query compare', 'address pattern hidden', 'group column'];

/** Server child input. */
export function c1659(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 31 ? 'entry' : 'position';
	return label + result + c1584(result.slice(1));
}
