import { c0583 } from './C0583.ts';
import { c0499 } from './C0499.ts';

const LABELS = ['type', 'session type', 'label', 'release build panel', 'change', 'severity directory party', 'report tree level', 'parent field', 'update', 'mode sort', 'server code section', 'update version count'];

/** Date asset reason section. */
export function c0643(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 24 ? 'template' : 'request';
	return label + result + c0583(result) + c0499(result.slice(1));
}
