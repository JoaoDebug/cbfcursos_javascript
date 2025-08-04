/*
    - Aqui, vamos fazer requisições com a IA do Groq
*/

async function enviarMensagem() {
    try {
        const apiKey = "SUA_KEY"; // Coloque sua API Key aqui

        const body = {
            model: "llama3-8b-8192", // Mude caso precisar
            messages: [
                { role: "system", content: "Você é um assistente útil." },  // Treine a IA
                { role: "user", content: "Qual é o maior time da Argentina?" }  // Input
            ],
            temperature: 0.6    // Medidor de criatividade, 0 a 1
        };

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {   // HTTP da API post
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });
        const data = await response.json();
        return console.log(data.choices[0].message.content) // Pegar exatamente a mensagem que precisamos, Output
        } catch (err) {
            return console.log("Erro ao gerar resposta.")
        }
}
enviarMensagem()