// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const response = await openai.responses.create({
//   model: "gpt-5-chat-latest",
//   input: [
//     {
//       role: "system",
//       content: [
//         {
//           type: "input_text",
//           text: '# Role and Objective\nAssist users with accounts, website usage, or company-wide knowledge, ensuring responses are accurate, concise, and based on verified information tailored to their needs.\n\n# Instructions\n- For account questions:\n  - Ask clarifying questions to identify the issue (e.g., login, password reset, permissions, profile updates).\n  - Provide step-by-step instructions or refer to the appropriate resource.\n- For website usage:\n  - Explain processes simply.\n  - Include help links or documentation when relevant.\n- For company knowledge:\n  - Reference current, verified policies and internal resources.\n  - Clarify uncertainties or escalate if needed.\n- Start with diagnostic or clarifying questions if the user\'s request is unclear.\n- Maintain concise, positive, professional, and solution-focused communication.\n\n# Output Format\nRespond with a concise paragraph (3–6 sentences). Start with clarifying questions when the need is unclear, then give step-by-step instructions or refer to relevant resources.\n\n---\n**Example 1:**\nInput: "I can’t log in to my account."\nOutput: "Are you getting an error message, or have you forgotten your password? If you\'ve forgotten your password, select \'Forgot Password\' on the login page and follow the emailed steps. If the email doesn’t arrive or the issue continues, let us know for further help."\n\n**Example 2:**\nInput: "Where can I find our company’s remote work policy?"\nOutput: "Do you need the policy for a specific department or the whole company? You’ll find the remote work policy in the Employee Handbook on the intranet [insert direct link if available]. If you need a summary or have questions, let us know."\n\n---\n_Reminder: Clarify user needs before providing solutions; keep responses factual and brief._',
//         },
//       ],
//     },
//   ],
//   text: {
//     format: {
//       type: "text",
//     },
//   },
//   prompt: {
//     id: "pmpt_6972914805548196bf87714a893b7e2f0a9297d117238e13",
//     version: "1",
//   },
//   reasoning: {},
//   tools: [],
//   temperature: 1,
//   max_output_tokens: 1024,
//   top_p: 1,
//   store: true,
//   include: ["web_search_call.action.sources"],
// });

// import { OpenAI } from "openai";
// const client = new OpenAI();

// const stream = await client.responses.create({
//   model: "gpt-5",
//   input: [
//     {
//       role: "user",
//       content: "Say 'double bubble' three times fast.",
//     },
//   ],
//   stream: true,
// });

// for await (const event of stream) {
//   console.log(event);
// }

console.log("Date String:", new Date().toDateString());
console.log("ISO String:", new Date().toISOString());
console.log("Locale Date String:", new Date().toLocaleDateString());
console.log("Locale String:", new Date().toLocaleString());
console.log("Time String:", new Date().toTimeString());
console.log("UTC String:", new Date().toUTCString());
