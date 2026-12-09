import { c1063 } from './C1063.ts';
import { c1020 } from './C1020.ts';
import { c1077 } from './C1077.ts';

const LABELS = ['input snapshot party', 'condition token node', 'condition dashboard', 'index', 'component build directory', 'button', 'bundle pattern asset'];

/** Severity source parent hidden cover task reason tree rule. */
export function c1118(input: string): string {
	const config = { title: 'Info server parent button comment total model collapse.', count: 621, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Step file task field data config.';
	}
	return [label, result, c1063(result), c1020(label), c1077(result)].join('/');
}
