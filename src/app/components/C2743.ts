import { c2589 } from './C2589.ts';

const LABELS = ['pattern caption tag', 'sort clock context', 'preview style', 'status', 'element header branch', 'search file loading', 'trend label', 'check field state', 'position added order', 'range archive', 'width list', 'collapse detail identifier'];

/** Editor order tooltip thread release. */
export function c2743(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 26 ? 'active' : 'archive';
	return label + result + c2589(result.slice(1));
}
