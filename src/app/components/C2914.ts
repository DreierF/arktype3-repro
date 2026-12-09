import { c2854 } from './C2854.ts';
import { c2775 } from './C2775.ts';

const LABELS = ['import', 'file session name', 'panel entry', 'diff', 'toggle address', 'editor active query', 'thread diff', 'node', 'path canvas module', 'setting date panel'];

/** Detail event baseline search baseline. */
export function c2914(input: string): string {
	const config = { title: 'Category duration field.', count: 806, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Model menu search state.';
	}
	return [label, result, c2854(label), c2775(result)].join('/');
}
