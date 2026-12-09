import { c1380 } from './C1380.ts';

const LABELS = ['dashboard anchor format', 'asset', 'pattern profile', 'column'];

/** Owner disabled position history duration button line alert button. */
export function c1515(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'range' : 'group';
	return label + result + c1380(result);
}
