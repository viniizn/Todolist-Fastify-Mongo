import fastify from "fastify";

const app = fastify();

app.get("/", async() => {
    return {message: "API rodando"};
});

app.listen({port: 3333}).then(() => {
    console.log("Servidor rodando na porta 3333");
})