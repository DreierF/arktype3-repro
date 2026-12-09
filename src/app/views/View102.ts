import { part0 } from './view102/Part0.ts';
import { part1 } from './view102/Part1.ts';
import { part2 } from './view102/Part2.ts';
import { part3 } from './view102/Part3.ts';
import { part4 } from './view102/Part4.ts';
import { part5 } from './view102/Part5.ts';

/** Renders the planning reviews view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('reviews'), part1('reviews'), part2('reviews'), part3('reviews'), part4('reviews'), part5('reviews')].join('\n');
}
