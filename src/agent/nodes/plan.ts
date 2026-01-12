import {model} from "../../llm/model";
export async function planSteps(state : any){
    const prompt = `Break the task into ordered, executable steps.
    Return only bullet points.
    Task : ${state.input}`;
    const res = await model.invoke(prompt);
    const steps = (res.content as string )
    .split("\n")
    .map(s=>s.replace(/^\-/,"").trim())
    .filter(Boolean);
    return {
        ...state,
        steps,
    };
}