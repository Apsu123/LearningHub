import { dictionary } from "./store";
import { get } from 'svelte/store'

export function insertString(base:string, insert:string, position:number) {
  return base.slice(0, position) + insert + base.slice(position);
}

// Example usage


export async function getModelResponse(question:string) {
  let responseText = '';

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer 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`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          {
            role: 'user',
            content: question,
          },
        ],
        'response_format': {"type":"json_object"},
        'temperature':0.2,
      }),
    });

    const data = await res.json();
    responseText = data.choices?.[0]?.message?.content || '';
    console.log('Model response:', responseText);
  } catch (error) {
    console.error('Error:', error);
  }

  return responseText;
}

/**getModelResponse().then((responseText) => {
  // You can use the responseText here
  console.log('Stored response:', responseText);
}); */
