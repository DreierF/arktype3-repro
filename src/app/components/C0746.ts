import { c0625 } from './C0625.ts';

const LABELS = ['annotation percent', 'data', 'origin', 'check detail', 'result dialog property', 'period total'];

/** Percent score badge. */
export function c0746(input: string): string {
	const config = { title: 'Preview thread title change progress list chart.', count: 116, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Unit history error condition snapshot source summary caption.';
	}
	return [label, result, c0625(label)].join('/');
}
