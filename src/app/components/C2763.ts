import { c2630 } from './C2630.ts';
import { c2706 } from './C2706.ts';
import { c2699 } from './C2699.ts';

const LABELS = ['query cover file', 'index origin branch', 'location user collapse', 'active', 'depth remark', 'status tag editor', 'action depth info', 'element', 'layout note time'];

/** Hidden editor folder limit identifier. */
export function c2763(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 26 ? 'style' : 'address';
	return label + result + c2630(input) + c2706(result) + c2699(result.slice(1));
}
