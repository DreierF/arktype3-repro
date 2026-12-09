import { c1467 } from './C1467.ts';
import { c1471 } from './C1471.ts';
import { c1525 } from './C1525.ts';

const LABELS = ['thread language source', 'version', 'group', 'model detail'];

/** Rule summary directory. */
export function c1606(input: string): string {
	const config = { title: 'Created input date tooltip field address type.', count: 611, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Panel author asset area exterior location.';
	}
	return [label, result, c1467(label), c1471(label), c1525(input)].join('/');
}
