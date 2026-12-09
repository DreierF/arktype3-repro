import { c0632 } from './C0632.ts';
import { c0619 } from './C0619.ts';
import { c0471 } from './C0471.ts';

const LABELS = ['archive', 'editor', 'task scope', 'input channel', 'code icon', 'badge text height', 'index server context', 'language value meter', 'revision', 'identifier', 'comment step title'];

/** Address record filter input rating. */
export function c0647(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 36 ? 'detail' : 'origin';
	return label + result + c0632(label) + c0619(result.slice(1)) + c0471(input);
}
