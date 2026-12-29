import type {
    Dictionary
} from "#shared";
import {
    Tag
} from "#entities";


export const formFor = (
    template: Dictionary,
    properties: Dictionary,
    func: (form: any) => void,
): string => {
    const attributes = {
        action: properties.url ? properties.url : '#',
        method: "post"
    };
    const formTag = new Tag("form", attributes);
    return formTag.toString();
}