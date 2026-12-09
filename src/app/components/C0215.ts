import { c0206 } from './C0206.ts';

const LABELS = ['column', 'added', 'meter', 'item area content', 'field', 'thread figure', 'order time', 'health title baseline', 'unit', 'element condition'];

/** Child menu cover error task height. */
export function c0215(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 26 ? 'profile' : 'tag';
	return label + result + c0206(result);
}
