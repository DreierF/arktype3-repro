import { c1967 } from './C1967.ts';
import { c2055 } from './C2055.ts';
import { c2000 } from './C2000.ts';

const LABELS = ['parent icon percent', 'tooltip asset', 'limit list', 'stage', 'connector level', 'project'];

/** Rule collapse item icon. */
export function c2098(input: string): string {
	const config = { title: 'Spark duration limit limit condition thread.', count: 725, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Update height path description action.';
	}
	return [label, result, c1967(label), c2055(input), c2000(result.slice(1))].join(' ');
}
