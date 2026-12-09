import { c0034 } from './C0034.ts';
import { c0185 } from './C0185.ts';

const LABELS = ['depth summary hidden', 'clock thread channel', 'position scope context', 'asset'];

/** Node date warning percent child check target connector component. */
export function c0199(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 47 ? 'sort' : 'expand';
	return label + result + c0034(result.slice(1)) + c0185(input);
}
