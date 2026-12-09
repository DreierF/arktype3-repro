import { c0687 } from './C0687.ts';
import { c0656 } from './C0656.ts';
import { c0629 } from './C0629.ts';

const LABELS = ['annotation state path', 'width', 'test', 'session height alert', 'toggle directory', 'scope order', 'style comment', 'view header'];

/** Node state active key chart. */
export function c0691(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 41 ? 'level' : 'style';
	return label + result + c0687(result.slice(1)) + c0656(label) + c0629(label);
}
