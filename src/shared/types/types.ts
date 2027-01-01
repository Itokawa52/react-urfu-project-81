export type Nullable<T> = T | null | undefined;
type AttributeValue = string | number | boolean;
export type StringRecord = Record<string, string>;
export type SymbolRecord = Record<string, AttributeValue>;
export type ObjectRecord = Record<string, AttributeValue | SymbolRecord>;
export type ObjectWithField = {
    field: string,
    value: ObjectRecord,
}
export type BreakingObject = {
    objectWithoutFields: ObjectRecord;
    fields: ObjectRecord;
}