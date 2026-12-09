import { c2241 } from './C2241.ts';
import { c2352 } from './C2352.ts';
import { c2243 } from './C2243.ts';

const LABELS = ['entry', 'editor', 'description', 'text uptake plugin', 'selection', 'area', 'selection', 'widget', 'session tag depth'];

/** Version baseline cover rule. */
export function c2394(input: string): string {
	const config = { title: 'Check health menu.', count: 600, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Loading account target.';
	}
	return [label, result, c2241(input), c2352(result.slice(1)), c2243(input)].join(' ');
}
