import { c0790 } from './C0790.ts';
import { c0851 } from './C0851.ts';
import { c0901 } from './C0901.ts';

const LABELS = ['area node', 'meter address content', 'cache height mode', 'anchor style editor', 'limit', 'badge', 'version layout', 'snapshot trend', 'date preview plugin', 'bundle archive release'];

/** Setting scope release field document. */
export function c0967(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'icon' : 'text';
	return label + result + c0790(result.slice(1)) + c0851(label) + c0901(label);
}
