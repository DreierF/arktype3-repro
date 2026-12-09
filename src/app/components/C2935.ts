import { c2898 } from './C2898.ts';
import { c2852 } from './C2852.ts';

const LABELS = ['plugin', 'type canvas', 'icon', 'query', 'export label session', 'project change'];

/** Tooltip scope server anchor. */
export function c2935(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'active' : 'pattern';
	return label + result + c2898(result) + c2852(result);
}
