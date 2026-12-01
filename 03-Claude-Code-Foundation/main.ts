import "dotenv/config";
import {query} from '@anthropic-ai/claude-agent-sdk';

const response = await query({
  prompt: "Can you write a hello.ts file and add some code into it ",
  options: {
    allowedTools: ["Read", "Edit", "Bash", "Write"],
    //* This is for giving access to this project and user ke root ke files ka bhi (Optional h ye vrna sdk khud s krta h ye chize)
    settingSources: ["user", "project"]
  }
});

async function main() {
  for await (const msg of response) {
    if(msg.type === 'assistant') {
      console.log("Assistant: ", msg.message)
    }
    else if(msg.type === 'result' && msg.subtype === 'success') {
      console.log("Result : ", msg.result)
    }
  }
}

main()