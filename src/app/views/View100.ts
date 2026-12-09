import { part0 } from './view100/Part0.ts';
import { part1 } from './view100/Part1.ts';
import { part2 } from './view100/Part2.ts';
import { part3 } from './view100/Part3.ts';
import { part4 } from './view100/Part4.ts';
import { part5 } from './view100/Part5.ts';
import { part6 } from './view100/Part6.ts';
import { part7 } from './view100/Part7.ts';
import { part8 } from './view100/Part8.ts';
import { part9 } from './view100/Part9.ts';
import { part10 } from './view100/Part10.ts';

/** Renders the planning review-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('review-edit'), part1('review-edit'), part2('review-edit'), part3('review-edit'), part4('review-edit'), part5('review-edit'), part6('review-edit'), part7('review-edit'), part8('review-edit'), part9('review-edit'), part10('review-edit')].join('\n');
}
