import type {
    SymbolRecord,
    Nullable,
    ObjectWithField,
} from "#shared";

export const getValueWithoutField = (
    value: Nullable<SymbolRecord>,
    field: string
): ObjectWithField => {
    if (!value) {
        return {
          field: '',
          value: {}
        };
    }
    const { [field]: newField, ...newValue } = value;
    return {
        value: newValue,
        field: newField ? newField.toString() : '',
    };
}