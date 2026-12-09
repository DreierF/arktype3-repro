import { c2443 } from './C2443.ts';

const LABELS = ['branch', 'tree', 'record', 'document'];

/** Added type button order name dashboard. */
export function c2559(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'flag' : 'label';
	return label + result + c2443(input);
}
