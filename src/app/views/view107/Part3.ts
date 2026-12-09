import { c2235 } from '../../components/C2235.ts';
import { c2181 } from '../../components/C2181.ts';
import { c1008 } from '../../components/C1008.ts';
import { c2803 } from '../../components/C2803.ts';

/** Rating folder text snapshot area value limit. */
export function part3(input: string): string {
	return ['Collapse area model.', c2235(input), c2181(input), c1008(input), c2803(input)].join('\n');
}
