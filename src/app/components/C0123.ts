import { c0058 } from './C0058.ts';
import { c0000 } from './C0000.ts';
import { c0115 } from './C0115.ts';

const LABELS = ['panel', 'date', 'size text template', 'disabled snapshot unit', 'duration flag', 'message', 'field', 'data', 'change type', 'loading file'];

/** Name summary size identifier time bundle active version channel. */
export function c0123(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'author' : 'total';
	return label + result + c0058(label) + c0000(label) + c0115(result.slice(1));
}
