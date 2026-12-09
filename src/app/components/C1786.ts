import { c1616 } from './C1616.ts';
import { c1717 } from './C1717.ts';
import { c1621 } from './C1621.ts';

const LABELS = ['item duration', 'search component', 'height figure server', 'diff log', 'setting'];

/** Origin error comment. */
export function c1786(input: string): string {
	const config = { title: 'Description empty input filter origin panel tree action.', count: 888, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Level source update link element empty.';
	}
	return [label, result, c1616(result), c1717(result.slice(1)), c1621(result.slice(1))].join(' ');
}
