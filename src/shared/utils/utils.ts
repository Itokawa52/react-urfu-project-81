import type {
    SymbolRecord,
    Nullable,
    ObjectWithField,
    BreakingObject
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

export const breakObjectDownIntoFields = (
    value: Nullable<SymbolRecord>,
    fields: string[]
): BreakingObject => {
    if (!value) {
        return {
            objectWithoutFields: {},
            fields: {}
        };
    }
    let objByFields: SymbolRecord = {};
    let objWithoutFields: SymbolRecord = value;

    for (const field of fields) {
        const { [field]: newField, ...newObj } = objWithoutFields;
        if (newField) {
            objByFields = {
                [field]: newField,
                ...objByFields,
            };
        }
        objWithoutFields = newObj;
    }
    return {
      objectWithoutFields: objWithoutFields,
      fields: objByFields
    };
}

export const getWordWithCapitalLetter = (word: string): string => {
    return word.charAt(0).toUpperCase() + word.slice(1);
}