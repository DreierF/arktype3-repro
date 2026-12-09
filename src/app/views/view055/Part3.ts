import { c0964 } from '../../components/C0964.ts';
import { c1338 } from '../../components/C1338.ts';

/** Baseline account period badge file. */
export function part3(input: string): string {
	return ['Info component height.', c0964(input), c1338(input)].join('\n');
}
