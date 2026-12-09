import { c2375 } from './C2375.ts';
import { c2387 } from './C2387.ts';

const LABELS = ['level record', 'canvas selection archive', 'directory', 'range', 'state depth count', 'time', 'button active', 'node context flag', 'scope model', 'summary date server', 'rating tag'];

/** Preview panel toggle view version. */
export function c2538(input: string): string {
	const config = { title: 'List period width task element project party snapshot column.', count: 115, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Review active row.';
	}
	return [label, result, c2375(input), c2387(result)].join('/');
}
