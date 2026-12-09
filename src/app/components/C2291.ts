import { c2144 } from './C2144.ts';
import { c2091 } from './C2091.ts';

const LABELS = ['group diff', 'party', 'row', 'snapshot canvas', 'search column path'];

/** Bundle duration time cache filter section diff height folder. */
export function c2291(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 33 ? 'bundle' : 'action';
	return label + result + c2144(result.slice(1)) + c2091(input);
}
