const port = Number(Deno.env.get("PORT") ?? 3000);

Deno.serve({ port }, () => new Response(`deno-port-env up on :${port}\n`));

console.log(`Listening on :${port}`);
