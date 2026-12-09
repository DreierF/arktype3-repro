import { c0954 } from './C0954.ts';
import { c0925 } from './C0925.ts';
import { c0840 } from './C0840.ts';

const LABELS = ['category status mode', 'active flag', 'mode', 'collapse', 'revision address'];

/** Size event condition plugin task node baseline warning dialog. */
export function c1002(input: string): string {
	const config = { title: 'Compare period server report.', count: 659, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Sort marker flag percent origin session style.';
	}
	return [label, result, c0954(label), c0925(label), c0840(result.slice(1))].join('-');
}
