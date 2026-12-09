import { c0976 } from './C0976.ts';
import { c1051 } from './C1051.ts';
import { c1045 } from './C1045.ts';

const LABELS = ['clock bundle', 'revision release', 'action depth', 'unit session', 'tooltip', 'export'];

/** Compare query module channel text file button stage node. */
export function c1123(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 38 ? 'issue' : 'category';
	return label + result + c0976(result.slice(1)) + c1051(input) + c1045(result.slice(1));
}
