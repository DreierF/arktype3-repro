import { c1681 } from './C1681.ts';
import { c1676 } from './C1676.ts';

const LABELS = ['report editor module', 'build diff', 'score collapse error', 'origin channel scope', 'filter log chart', 'issue range total', 'limit', 'plugin canvas context', 'property'];

/** Check hidden condition total stage annotation module depth duration. */
export function c1851(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'type' : 'line';
	return label + result + c1681(result.slice(1)) + c1676(result);
}
