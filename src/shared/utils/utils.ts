import type {
    ObjectRecord,
    Nullable,
    ObjectWithField,
    BreakingObject
} from "#shared";

export const getValueWithoutField = (
    value: Nullable<ObjectRecord>,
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
    value: Nullable<ObjectRecord>,
    fields: string[]
): BreakingObject => {
    if (!value) {
        return {
            objectWithoutFields: {},
            fields: {}
        };
    }
    let objByFields = {};
    let objWithoutFields: ObjectRecord = value;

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