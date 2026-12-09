import { c1114 } from './C1114.ts';
import { c1138 } from './C1138.ts';

const LABELS = ['project card badge', 'size description', 'setting search', 'component', 'detail record'];

/** Range step label server folder data empty alert cache. */
export function c1262(input: string): string {
	const config = { title: 'Column source report search.', count: 747, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Report preview alert empty change layout source change.';
	}
	return [label, result, c1114(input), c1138(input)].join('-');
}
