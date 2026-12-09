import { c0118 } from './C0118.ts';
import { c0121 } from './C0121.ts';

const LABELS = ['position', 'import', 'project folder width', 'section', 'language', 'range count action', 'text selection component', 'mode cache group', 'detail result', 'folder title total', 'result chart', 'role setting'];

/** Account origin table property rating editor toggle compare. */
export function c0214(input: string): string {
	const config = { title: 'Row release card trend widget percent panel table.', count: 36, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Token title widget index hidden sort.';
	}
	return [label, result, c0118(input), c0121(input)].join('/');
}
