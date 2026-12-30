import { Tag } from '#entities';
import type {
    StringRecord,
    SymbolRecord,
    Nullable,
} from "#shared";



export const getLabel = (
    name: string
): Tag => {
    const attrs = {
        "for": name,
    };
    return new Tag("label", attrs);
}

export const getInputTag = (
    field: string,
    name: string,
    content: string,
    props?: SymbolRecord
): Tag => {
    let tag: Tag;
    if (field === 'textarea') {
        tag = getTextArea(name, content, props);
    }
    else {
        tag = getInput(name, content, props);
    }
    return tag;
}

const getTextArea = (
    name: string,
    content: string,
    props?: SymbolRecord
): Tag => {
    const baseAttributes = {
        cols: 20,
        rows: 40,
        name: name,
        ...props
    };
    return new Tag("textarea", baseAttributes, content);
}

const getInput = (
    name: string,
    content: string,
    props?: SymbolRecord
): Tag => {
    const baseAttribute = {
        name: name,
        type: 'text',
        value: content,
        ...props
    };
    return new Tag("input", baseAttribute);
}
