import type {
    StringRecord,
    ObjectRecord,
    Nullable,
} from "#shared";
import {
    getValueWithoutField,
    breakObjectDownIntoFields
} from '#shared'
import { Tag } from '#entities';

import {
    getLabel,
    getInputTag
} from '../utils/utils.js'


export class Form {
    template: StringRecord;
    tags: Tag[];
    constructor(template: StringRecord) {
        this.template = template;
        this.tags = [];
    }

    input(name: string, props?: Nullable<ObjectRecord>) {
        const content = this.template[name];
        if (content === undefined) {
            throw new Error(`Field "${name}" does not exist in the template.`);
        }

        const { "field": tagType, value } = getValueWithoutField(props, "as");
        const {
            "objectWithoutFields": tagProps,
            "fields": labelProps
        } = breakObjectDownIntoFields(value, ["label", "labelHtml"]);

        const label = getLabel(name, labelProps);
        this.tags.push(label);

        const tag = getInputTag(tagType, name, content, tagProps);
        this.tags.push(tag);
    }

    submit(value: string = "Save") {
        const tag = new Tag("input", {
            type: "submit",
            value,
        });

        this.tags.push(tag);
    }
}