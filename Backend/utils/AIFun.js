const {OpenAI} = require("openai");

const ai = new OpenAI(
    {
        apiKey: process.env.OPEN_AI_KEY,
    }
);

const textAi = async(promptMsg, textFile)=>
{
    const response = await ai.chat.completions.create(
        {
            model: "gpt-4o-mini",
            messages: [
                {role: "system", content: "You are helpful assistant or meeting notes summarizer, summarize according to given prompt in HTML text form with proper font and style in formal way"},
                {role: "user", content: `Prompt: ${promptMsg}, transcript: ${textFile}`}],
        }
    );

    return response.choices[0].message;
}

module.exports = {textAi}