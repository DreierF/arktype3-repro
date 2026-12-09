import { c1763 } from './C1763.ts';
import { c1700 } from './C1700.ts';

const LABELS = ['revision server', 'archive owner build', 'editor rule', 'task'];

/** Template width field. */
export function c1782(input: string): string {
	const config = { title: 'Active node project title.', count: 247, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Message meter album menu.';
	}
	return [label, result, c1763(result), c1700(result)].join(' ');
}
