import { c2319 } from './C2319.ts';
import { c2251 } from './C2251.ts';

const LABELS = ['task area area', 'value', 'query', 'report duration', 'button'];

/** Archive reason tag uptake panel exterior. */
export function c2374(input: string): string {
	const config = { title: 'Note chart mode line.', count: 760, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Mode flag warning option panel.';
	}
	return [label, result, c2319(input), c2251(result.slice(1))].join('/');
}
