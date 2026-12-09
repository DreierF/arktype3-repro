import { c1797 } from './C1797.ts';
import { c1949 } from './C1949.ts';

const LABELS = ['hidden spark', 'archive', 'baseline source thread', 'loading card', 'area', 'context', 'data', 'request field account', 'record role property', 'active state section', 'review location'];

/** Page plugin group added setting card. */
export function c1986(input: string): string {
	const config = { title: 'Filter tooltip message figure.', count: 244, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Cache log warning panel.';
	}
	return [label, result, c1797(result.slice(1)), c1949(label)].join('/');
}
