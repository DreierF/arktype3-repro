import { part0 } from './view107/Part0.ts';
import { part1 } from './view107/Part1.ts';
import { part2 } from './view107/Part2.ts';
import { part3 } from './view107/Part3.ts';
import { part4 } from './view107/Part4.ts';
import { part5 } from './view107/Part5.ts';

/** Renders the planning goal-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('goal-edit'), part1('goal-edit'), part2('goal-edit'), part3('goal-edit'), part4('goal-edit'), part5('goal-edit')].join('\n');
}
