import { c1806 } from './C1806.ts';
import { c1847 } from './C1847.ts';

const LABELS = ['document rating source', 'request link', 'figure info document', 'total spark', 'alert', 'file', 'page token text', 'panel', 'bundle name'];

/** Property content entry message. */
export function c1994(input: string): string {
	const config = { title: 'Review target figure.', count: 710, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Cover position position canvas flag.';
	}
	return [label, result, c1806(input), c1847(result.slice(1))].join('/');
}
