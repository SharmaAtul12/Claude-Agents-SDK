import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";

//! Without Chat Session Management Example
// async function main() {
//   const response = await query({
//     prompt: "My Phone No Is 1234567890 . ",
//   });

//   //* this will know my phone number as i am passing it in the prompt as a context . 
//   for await (const message of response) {
//     if (message.type === "result" && message.subtype === "success") {
//       console.log(`Final Result :-> ${message.result}`);
//     }
//   }

//   //* This is another query call , and we know that llm calls are stateless , so it will not know my phone number . 
//   for await (const message of query({prompt : "What is my phone number ?"})) {
//     if (message.type === "result" && message.subtype === "success") {
//       console.log(`Final Result :-> ${message.result}`);
//     }
//   }
// }

//! With Chat Session Management Example with continue : true
// async function main() {
//   const response = await query({
//     prompt: "My Phone No Is 1234567890 . ",
//   });

//   //* this will know my phone number as i am passing it in the prompt as a context . 
//   for await (const message of response) {
//     if (message.type === "result" && message.subtype === "success") {
//       console.log(`Final Result :-> ${message.result}`);
//     }
//   }

//   //* continue : true resumes the most recent chat session : now it will know my phone number as it is continuing the previous chat session .
//   for await (const message of query({prompt : "What is my phone number ?", options: {continue: true}})) {
//     if (message.type === "result" && message.subtype === "success") {
//       console.log(`Final Result :-> ${message.result}`);
//     }
//   }
// }

//! With Chat Session Management Example with Session ID (Created on Anthropic servers)
async function main() { 
  let sessionId: string | undefined = undefined;
  const response = await query({
    prompt: "My Phone No Is 1234567890 . ",
  });

  //* So iss conversation ke ek session id hogi , and agr mujhe yhi s conversation ko resume karna hai to mujhe ye session id use karni hogi .
  for await (const message of response) {
    if (message.type === "result" && message.subtype === "success") {
      console.log(`Final Result :-> ${message.result}`);
      console.log(`Session ID :-> ${message.session_id}`);
      sessionId = message.session_id;
    }
  }

  //* Using the session ID to resume the conversation in the another query .. 
  for await (const message of query({prompt : "What is my phone number ?", options: {resume: sessionId}})) {
    if (message.type === "result" && message.subtype === "success") {
      console.log(`Final Result :-> ${message.result}`);
    }
  }
}

main();
