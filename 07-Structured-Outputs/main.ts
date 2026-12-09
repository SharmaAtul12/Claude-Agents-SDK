import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";


//* Define the shape of data you want back
const schema = {
  type: "object",
  properties: {
    finalAns: { type: "number" },
    explaination: { type: "string" },
  },
  required: ["company_name"]
};

async function main() {
  for await (const message of query({
    prompt: "What is the 4 + 4 ? ",
    options: {
      outputFormat: {
        type: "json_schema",
        schema: schema
      }
    }
  })) {
    if (message.type === "result" && message.subtype === "success") {
      console.log(`Final Result :-> ${message.result}`);
    }
  }
}

main();

//! We can also use zod as validation library to define the schema and validate the output. 
