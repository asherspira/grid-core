/**
 * @typedef {import('./registry.js').CellType} CellType
 * @typedef {import('./registry.js').CellContext} CellContext
 * @typedef {import('./registry.js').ColorValue} ColorValue
 * @typedef {import('./registry.js').ParseResult} ParseResult
 * @typedef {import('./registry.js').TypeRegistry} TypeRegistry
 */
/**
 * Printable single-character key helper (ignores Ctrl/Meta/Alt shortcuts).
 * @param {{ key: string, ctrlKey?: boolean, metaKey?: boolean, altKey?: boolean }} ev
 * @returns {boolean}
 */
export function isPrintableKey(ev: {
    key: string;
    ctrlKey?: boolean;
    metaKey?: boolean;
    altKey?: boolean;
}): boolean;
/**
 * Safe equality helper that understands `MIXED`, arrays, and `ColorValue` objects.
 * @param {any} a
 * @param {any} b
 * @returns {boolean}
 */
export function safeEquals(a: any, b: any): boolean;
/**
 * Safe serializer wrapper: `serialize` NEVER emits `MIXED` (returns `undefined` instead).
 * @param {CellType} typeDef
 * @param {any} value
 * @param {CellContext} [ctx]
 * @returns {any}
 */
export function safeSerializeValue(typeDef: CellType, value: any, ctx?: CellContext): any;
/**
 * Formats a value using grid-level `MIXED` / `null` interception first.
 * @param {CellType} typeDef
 * @param {any} value
 * @param {CellContext} ctx
 * @returns {string}
 */
export function formatCellValue(typeDef: CellType, value: any, ctx: CellContext): string;
/**
 * Normalizes enum choice definitions.
 * @param {CellContext} ctx
 * @returns {Array<{ value: string | number, label: string, icon?: string, disabled?: boolean }>}
 */
export function getEnumChoices(ctx: CellContext): Array<{
    value: string | number;
    label: string;
    icon?: string;
    disabled?: boolean;
}>;
/**
 * Formats an RGBA or palette-slot color value.
 * @param {ColorValue} color
 * @returns {string}
 */
export function formatColorValue(color: ColorValue): string;
/**
 * Parses hex, `slot:fg:id` / `fg:id`, or structured color object.
 * @param {any} raw
 * @returns {ParseResult}
 */
export function parseColorInput(raw: any): ParseResult;
/**
 * Creates a fresh TypeRegistry pre-populated with all 12 v1 built-in types.
 * @returns {TypeRegistry}
 */
export function createDefaultRegistry(): TypeRegistry;
/** @type {CellType} */
export const textType: CellType;
/** @type {CellType} */
export const numberType: CellType;
/** @type {CellType} */
export const booleanType: CellType;
/** @type {CellType} */
export const enumType: CellType;
/** @type {CellType} */
export const colorType: CellType;
/** @type {CellType} */
export const thumbnailType: CellType;
/** @type {CellType} */
export const actionType: CellType;
/** @type {CellType} */
export const expandType: CellType;
/** @type {CellType} */
export const matrixType: CellType;
/** @type {CellType} */
export const vectorType: CellType;
/** @type {CellType} */
export const pickerType: CellType;
/** @type {CellType} */
export const readonlyType: CellType;
/** @type {CellType[]} */
export const BUILTIN_CELL_TYPES: CellType[];
export type CellType = import("./registry.js").CellType;
export type CellContext = import("./registry.js").CellContext;
export type ColorValue = import("./registry.js").ColorValue;
export type ParseResult = import("./registry.js").ParseResult;
export type TypeRegistry = import("./registry.js").TypeRegistry;
