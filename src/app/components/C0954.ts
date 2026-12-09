import { c0770 } from './C0770.ts';
import { c0839 } from './C0839.ts';
import { c0778 } from './C0778.ts';

const LABELS = ['created user text', 'snapshot', 'pattern disabled figure', 'child', 'marker review', 'hidden', 'tree data'];

/** Reason account history. */
export function c0954(input: string): string {
	const config = { title: 'Item input preview mode annotation active result.', count: 46, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Period data dialog.';
	}
	return [label, result, c0770(label), c0839(result.slice(1)), c0778(label)].join(' ');
}
