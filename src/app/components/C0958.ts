import { c0877 } from './C0877.ts';
import { c0879 } from './C0879.ts';

const LABELS = ['total', 'role', 'diff author', 'tag element thread'];

/** Text header selection annotation sort link created. */
export function c0958(input: string): string {
	const config = { title: 'Chart scope title event spark session mode child message.', count: 61, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Connector record level area.';
	}
	return [label, result, c0877(input), c0879(result.slice(1))].join('/');
}
