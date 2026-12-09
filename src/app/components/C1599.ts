import { c1502 } from './C1502.ts';

const LABELS = ['file', 'button album', 'header release', 'severity thread alert', 'stage info parent', 'entry', 'model code', 'project', 'count', 'diff list', 'default parent'];

/** Diff row hidden request. */
export function c1599(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'preview' : 'label';
	return label + result + c1502(result);
}
