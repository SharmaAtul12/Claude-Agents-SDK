import { query, type SDKUserMessage } from "@anthropic-ai/claude-agent-sdk";

/**
 * Streaming Input is Diff from Streaming Output (Also called Streaming Response) . 
 * Streaming Input means we are sending the input to the LLM in a streaming way , instead of sending the whole input at once .
 * Like In the claude :-> 
 * if any msg is running , then we type another msg and send it , then it will be added to the queue and will be processed after the first msg is completed .
 * 
 * and basically user yha p block nhi hoga , user ka msg queue m add hoga and then LLM will process it after the first msg is completed .
 * while in one shot input , user will be blocked until the LLM completes the processing of the input and then user can send another msg .
 */

//* Phla Msg complete hoga , then 2 sec ka wait hoga , then dusra msg send hoga .(Behaving like a queue)
async function* generateMessages(): AsyncGenerator<SDKUserMessage> {
  // First message
  yield {
    type: "user",
    message: {
      role: "user",
      content: "Analyze this codebase for security issues",
    },
    parent_tool_use_id: null,
  };

  // Wait for conditions or user input
  await new Promise((resolve) => setTimeout(resolve, 2000));

  yield {
    type: "user",
    message: {
      role: "user",
      content: "Also provide me possible fixes in main.fix.ts file with comments",
    },
    parent_tool_use_id: null,
  };
}

async function main() {
  for await (const message of query({
    prompt: generateMessages(),
    options: {
      maxTurns: 10,
      allowedTools: ["Read", "Grep", "Write", "Bash"],
    }
  }))

  if(message.type ===  'result' && message.subtype === "success") {
    console.log(`Final Result :-> ${message.result}`);
  }
}