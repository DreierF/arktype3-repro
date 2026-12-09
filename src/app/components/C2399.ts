import { c2365 } from './C2365.ts';
import { c2308 } from './C2308.ts';

const LABELS = ['document empty toggle', 'type component', 'preview loading', 'plugin'];

/** Review build name. */
export function c2399(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 34 ? 'change' : 'uptake';
	return label + result + c2365(result.slice(1)) + c2308(result.slice(1));
}
