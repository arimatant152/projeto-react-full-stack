import express from 'express'
import pkg from '@prisma/client';
import cors from 'cors'
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

const app = express();
app.use(express.json());
app.use(cors())

// Rota para CRIAR (POST)
app.post('/usuarios', async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name,
                age: Number(req.body.age)
            }
        });
        res.status(201).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao criar" });
    }
});

// --- ADICIONE ESTA PARTE AQUI EMBAIXO ---

// Rota para LISTAR (GET)
app.get('/usuarios', async (req, res) => {
    try {
        const users = await prisma.user.findMany(); // Pega todo mundo do banco
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar usuários" });
    }
});

// Usamos :id para receber o ID do usuário pela URL
app.put('/usuarios/:id', async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: req.params.id // Aqui ele pega o ID que vem da URL
            },
            data: {
                email: req.body.email,
                name: req.body.name,
                age: Number(req.body.age)
            }
        });
        res.status(200).json(user); // Status 200 é "OK" para atualizações
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao atualizar usuário" });
    }
});

app.delete('/usuarios/:id', async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id 
            }
        });

        res.status(200).json({ message: "Usuário deletado com sucesso!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao deletar usuário" });
    }
});

// --- FIM DA PARTE ADICIONADA ---

app.listen(3000, () => console.log("🚀 FINALMENTE O FOGUETE SUBIU!"));