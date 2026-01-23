import { OpenAI } from "openai";
const client = new OpenAI();

const stream = await client.responses.create({
  model: "gpt-4o-mini",
  input: [
    {
      role: "user",
      content: "Name all 8 planets in our solar system.",
    },
  ],
  stream: true,
});

for await (const event of stream) {
  console.log(event);
}
