import { part0 } from './view126/Part0.ts';
import { part1 } from './view126/Part1.ts';
import { part2 } from './view126/Part2.ts';
import { part3 } from './view126/Part3.ts';
import { part4 } from './view126/Part4.ts';
import { part5 } from './view126/Part5.ts';
import { part6 } from './view126/Part6.ts';
import { part7 } from './view126/Part7.ts';
import { part8 } from './view126/Part8.ts';
import { part9 } from './view126/Part9.ts';
import { part10 } from './view126/Part10.ts';

/** Renders the heatmap inventory view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('inventory'), part1('inventory'), part2('inventory'), part3('inventory'), part4('inventory'), part5('inventory'), part6('inventory'), part7('inventory'), part8('inventory'), part9('inventory'), part10('inventory')].join('\n');
}
