import { part0 } from './view101/Part0.ts';
import { part1 } from './view101/Part1.ts';
import { part2 } from './view101/Part2.ts';
import { part3 } from './view101/Part3.ts';
import { part4 } from './view101/Part4.ts';
import { part5 } from './view101/Part5.ts';

/** Renders the planning review-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('review-roles'), part1('review-roles'), part2('review-roles'), part3('review-roles'), part4('review-roles'), part5('review-roles')].join('\n');
}
