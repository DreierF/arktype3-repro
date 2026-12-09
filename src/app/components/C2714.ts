import { c2523 } from './C2523.ts';
import { c2600 } from './C2600.ts';
import { c2582 } from './C2582.ts';

const LABELS = ['marker', 'health', 'badge origin detail', 'filter icon', 'title', 'unit'];

/** Collapse server remark. */
export function c2714(input: string): string {
	const config = { title: 'Language plugin created step comment section width.', count: 6, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Input context tag column.';
	}
	return [label, result, c2523(result.slice(1)), c2600(result), c2582(label)].join('/');
}
