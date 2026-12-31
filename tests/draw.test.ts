import { eventBrush } from '../src/draw';
import type * as cg from '../src/types';

const makeEvent = (overrides: Partial<cg.MouchEvent>): cg.MouchEvent =>
  ({
    button: 0,
    shiftKey: false,
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    ...overrides,
  }) as cg.MouchEvent;

test('right-click modifier brush colors', () => {
  expect(eventBrush(makeEvent({ button: 2 }))).toBe('green');
  expect(eventBrush(makeEvent({ button: 2, shiftKey: true }))).toBe('red');
  expect(eventBrush(makeEvent({ button: 2, ctrlKey: true }))).toBe('red');
  expect(eventBrush(makeEvent({ button: 2, altKey: true }))).toBe('blue');
  expect(eventBrush(makeEvent({ button: 2, shiftKey: true, altKey: true }))).toBe('yellow');
  expect(eventBrush(makeEvent({ button: 2, ctrlKey: true, altKey: true }))).toBe('yellow');
});

test('shift + left-click modifier brush colors (#427)', () => {
  expect(eventBrush(makeEvent({ button: 0, shiftKey: true }))).toBe('green');
  expect(eventBrush(makeEvent({ button: 0, shiftKey: true, ctrlKey: true }))).toBe('red');
  expect(eventBrush(makeEvent({ button: 0, shiftKey: true, altKey: true }))).toBe('blue');
  expect(eventBrush(makeEvent({ button: 0, shiftKey: true, ctrlKey: true, altKey: true }))).toBe('yellow');
});
