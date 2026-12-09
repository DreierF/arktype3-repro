import { c2347 } from './C2347.ts';

const LABELS = ['canvas exterior profile', 'note', 'health property', 'duration', 'description release', 'card meter panel'];

/** Cover query category index compare field table. */
export function c2459(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 38 ? 'order' : 'level';
	return label + result + c2347(result);
}
