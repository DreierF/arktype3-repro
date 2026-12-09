import { c0809 } from './C0809.ts';
import { c0719 } from './C0719.ts';

const LABELS = ['anchor', 'code warning plugin', 'figure user description', 'report annotation selection', 'message style', 'added icon', 'cache preview', 'target toggle'];

/** Depth config progress period loading cover range count profile. */
export function c0811(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'style' : 'token';
	return label + result + c0809(label) + c0719(result.slice(1));
}
