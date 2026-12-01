// Author : Atul Sharma

interface Greeting {
  name: string;
  language?: "en" | "es" | "fr" | "hi";
}

const salutations: Record<NonNullable<Greeting["language"]>, string> = {
  en: "Hello",
  es: "Hola",
  fr: "Bonjour",
  hi: "Namaste",
};

function greet({ name, language = "en" }: Greeting): string {
  return `${salutations[language]}, ${name}!`;
}

const people: Greeting[] = [
  { name: "World" },
  { name: "Maria", language: "es" },
  { name: "Pierre", language: "fr" },
  { name: "Atul", language: "hi" },
];

for (const person of people) {
  console.log(greet(person));
}
