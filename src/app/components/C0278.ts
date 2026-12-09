import { c0266 } from './C0266.ts';
import { c0186 } from './C0186.ts';

const LABELS = ['count', 'snapshot', 'caption code icon', 'snapshot index'];

/** Baseline source clock index row. */
export function c0278(input: string): string {
	const config = { title: 'Test icon message update summary child.', count: 453, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Build editor log category percent.';
	}
	return [label, result, c0266(result), c0186(label)].join('/');
}
