import { c2474 } from './C2474.ts';

const LABELS = ['page flag scope', 'selection source module', 'exterior source element', 'template account', 'duration thread', 'section button event', 'option table', 'loading list', 'width diff score', 'spark'];

/** State archive method role chart view order. */
export function c2539(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 17 ? 'export' : 'chart';
	return label + result + c2474(result.slice(1));
}
