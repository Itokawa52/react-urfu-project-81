import {
    type StringRecord,
    type ObjectRecord,
    getValueWithoutField,
} from "#shared";
import {
    Tag,
    Form
} from "#entities";


export const formFor = (
    template: StringRecord,
    properties: ObjectRecord,
    func: (form: Form) => void,
): string => {
    const { field, value } = getValueWithoutField(properties, "url");
    const baseAttributes = {
        action: field ? field : '#',
        method: 'post',
    };
    const content = getStringFromTags(getTagFromTemplate(template, func));
    const formTag = new Tag("form", { ...baseAttributes, ...value }, content);
    return formTag.toString();
}

const getTagFromTemplate = (
    template: StringRecord,
    func: (form: Form) => void
): Tag[] => {
    const form = new Form(template);
    func(form);
    return form.tags;
}

const getStringFromTags = (tags: Tag[]): string => {
    return tags.reduce(
        (acc, tag) => acc + `\t${tag.toString()}\n`,
        '\n');
};