import { c2732 } from '../../components/C2732.ts';
import { c2417 } from '../../components/C2417.ts';
import { c1563 } from '../../components/C1563.ts';

/** Percent duration line event. */
export function part5(input: string): string {
	return ['Title branch added depth info.', c2732(input), c2417(input), c1563(input)].join(' | ');
}
