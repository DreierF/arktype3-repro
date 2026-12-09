import { c2476 } from './C2476.ts';
import { c2561 } from './C2561.ts';
import { c2438 } from './C2438.ts';

const LABELS = ['query', 'line', 'disabled hidden diff', 'card'];

/** Order node period check. */
export function c2574(input: string): string {
	const config = { title: 'Sort group line marker item filter item identifier model.', count: 443, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Default action address request change.';
	}
	return [label, result, c2476(label), c2561(label), c2438(result.slice(1))].join(' ');
}
