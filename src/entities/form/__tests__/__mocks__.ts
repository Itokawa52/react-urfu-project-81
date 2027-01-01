export const template = { name: 'rob', job: 'hexlet', gender: 'm' };

export const asTextArea = { as: 'textarea' };

export const inputName = '<input name="name" type="text" value="rob">';

export const inputJob = '<input name="job" type="text" value="hexlet">';

export const errorMessage = (message: string) =>
    `Field "${message}" does not exist in the template.`;

export const textareaJob = '<textarea cols="20" rows="40" name="job">hexlet</textarea>';

export const textareaGender = '<textarea cols="20" rows="40" name="gender">m</textarea>';

export const textareaWithAttribute = '<textarea cols="50" rows="50" name="job">hexlet</textarea>';

export const emptySubmit = `<input type="submit" value="Save">`;

export const submitWithValue = `<input type="submit" value="Wow">`;

export const labelName = `<label for="name">Name</label>`;

export const labelJob = `<label for="job">Job</label>`;

export const labelWithCustomContent = `<label for="job">Profession</label>`;

export const labelWithCustomProps = `<label for="job" class="label-lg">Profession</label>`;