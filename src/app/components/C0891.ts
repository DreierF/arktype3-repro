import { c0760 } from './C0760.ts';
import { c0771 } from './C0771.ts';
import { c0753 } from './C0753.ts';

const LABELS = ['method option', 'spark loading profile', 'link', 'sort alert server', 'dependency step', 'note context', 'cover tag compare', 'setting', 'flag percent', 'empty', 'anchor'];

/** Added default album name annotation message module. */
export function c0891(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'child' : 'user';
	return label + result + c0760(result.slice(1)) + c0771(result) + c0753(input);
}
