import { c0338 } from './C0338.ts';
import { c0208 } from './C0208.ts';

const LABELS = ['height menu expand', 'loading', 'user page author', 'panel'];

/** Bundle origin uptake compare condition warning time. */
export function c0358(input: string): string {
	const config = { title: 'Depth token tooltip.', count: 675, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Spark area request archive menu summary range.';
	}
	return [label, result, c0338(result.slice(1)), c0208(label)].join(' ');
}
