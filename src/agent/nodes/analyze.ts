import {model} from "../../llm/model";
export async function analyzeTask(state : any){
    const prompt = `Analyze the following task and restate it clearly:
    Task: ${state.input}`;

    const res = await model.invoke(prompt);
    return {
        ...state,
        steps:[],
        result:[],
        currentStep : 0,
        verified :false,
        input: res.content as string,
    };
}