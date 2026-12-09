import { c0878 } from './C0878.ts';
import { c0889 } from './C0889.ts';
import { c0845 } from './C0845.ts';

const LABELS = ['history anchor', 'category title language', 'origin level', 'profile folder', 'filter node album'];

/** Expand view info text column. */
export function c0994(input: string): string {
	const config = { title: 'Module context remark record date owner editor.', count: 752, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Collapse expand status method address file state.';
	}
	return [label, result, c0878(input), c0889(result.slice(1)), c0845(result.slice(1))].join('/');
}
