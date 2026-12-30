import {
    type StringRecord,
    type SymbolRecord,
    getValueWithoutField,
} from "#shared";
import {
    Tag
} from "#entities";


export const formFor = (
    template: StringRecord,
    properties: SymbolRecord,
    func: (form: any) => void,
): string => {
    const { field, value } = getValueWithoutField(properties, "url");
    const baseAttributes = {
        action: field ? field : '#',
        method: 'post',
    };
    const formTag = new Tag("form", { ...baseAttributes, ...value });
    return formTag.toString();
}

const getTagFromTemplate = (template: StringRecord,
                            func: (form: any) => void) => {
    
}