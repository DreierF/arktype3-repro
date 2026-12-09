import { part0 } from './view038/Part0.ts';
import { part1 } from './view038/Part1.ts';
import { part2 } from './view038/Part2.ts';
import { part3 } from './view038/Part3.ts';
import { part4 } from './view038/Part4.ts';
import { part5 } from './view038/Part5.ts';
import { part6 } from './view038/Part6.ts';
import { part7 } from './view038/Part7.ts';
import { part8 } from './view038/Part8.ts';
import { part9 } from './view038/Part9.ts';

/** Renders the boards collection-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('collection-edit'), part1('collection-edit'), part2('collection-edit'), part3('collection-edit'), part4('collection-edit'), part5('collection-edit'), part6('collection-edit'), part7('collection-edit'), part8('collection-edit'), part9('collection-edit')].join('\n');
}
