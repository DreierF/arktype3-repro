import { c0167 } from './C0167.ts';
import { c0224 } from './C0224.ts';

const LABELS = ['remark', 'target pattern', 'spark source', 'compare change', 'default', 'rule trend', 'language uptake build'];

/** Default order value page. */
export function c0303(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'line' : 'owner';
	return label + result + c0167(result.slice(1)) + c0224(result);
}
