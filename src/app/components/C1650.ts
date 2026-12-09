import { c1643 } from './C1643.ts';
import { c1467 } from './C1467.ts';
import { c1570 } from './C1570.ts';

const LABELS = ['code', 'sort', 'task revision scope', 'token', 'clock', 'group', 'key', 'source version query'];

/** Format count rule sort item step dependency check. */
export function c1650(input: string): string {
	const config = { title: 'Baseline thread group meter tree diff.', count: 64, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Component progress state project location parent element name setting.';
	}
	return [label, result, c1643(input), c1467(result.slice(1)), c1570(label)].join('-');
}
