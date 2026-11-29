const endpointBase = "https://fdnd-agency.directus.app";

export async function getEras() {
    const res = await fetch(`${endpointBase}/items/teylers_museum_exhibits_sections`);
    const { data } = await res.json();
    return data;
}

export async function getQuestions() {
    const res = await fetch(`${endpointBase}/items/teylers_museum_quiz_questions?fields=id,question,options,explanation_correct,explanation_wrong,exhibit_section_id&filter[exhibit_section_id][_nnull]=true`);
    const { data } = await res.json();

    console.log(data);
    return data;
}