import { c0233 } from './C0233.ts';
import { c0173 } from './C0173.ts';

const LABELS = ['author cover', 'task', 'dashboard value limit', 'area field', 'description', 'search button comment', 'date sort area', 'location', 'build', 'pattern rating comment', 'import width'];

/** Group scope build history search area code tree. */
export function c0275(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 31 ? 'line' : 'account';
	return label + result + c0233(input) + c0173(result);
}
