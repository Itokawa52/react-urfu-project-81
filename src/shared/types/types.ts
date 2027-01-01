export type Nullable<T> = T | null | undefined;
export type StringRecord = Record<string, string>;
export type SymbolRecord = Record<string, string | number | boolean>;
export type ObjectWithField = {
    field: string,
    value: SymbolRecord,
}
export type BreakingObject = {
    objectWithoutFields: SymbolRecord;
    fields: SymbolRecord;
}