import express from 'express';
import fs from 'fs';

const app = express();
const port = 3000;

app.use(express.json());

const readData = async (path: string) => {
  const data = fs.readFileSync(path, 'utf8');
  return JSON.parse(data);
};

const writeData = async (path: string, data: object) => {
  fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8');
};

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/users', async (req, res) => {
  try {
    const users = await readData('./users.json');
    res.json(users);
  } catch (err) {
    res.status(500).send('Internal Server Error');
  }
});

app.get('/users/:id', async (req, res) => {
  try {
    const users = await readData('./users.json');
    const user = users.find((u: { id: number }) => u.id === parseInt(req.params.id, 10));
    if (user) {
      res.json(user);
    } else {
      res.status(404).send('User not found2');
    }
  } catch (err) {
    res.status(500).send('Internal Server Error');
  }
});

app.post('/users', async (req, res) => {
  try {
    const users = await readData('./users.json');
    const body = req.body
    const id =
      users.length ? users[users.length - 1].id + 1 : 1;
    const name = body.name
    const newUser = {
      id,
      name
    };
    users.push(newUser);
    await writeData('./users.json', users);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).send('Internal Server Error');
  }
});

app.put('/users/:id', async (req, res) => {
  try {
    const users = await readData('./users.json');
    const userId = parseInt(req.params.id, 10);
    // もし見つからなかった場合は-1が返る
    const userIndex = users.findIndex((u: { id: number }) => u.id === userId);

    if (userIndex !== -1) {
      const updatedUser = {
        id: userId,
        name: req.body.name
      };
      users[userIndex] = updatedUser;
      await writeData('./users.json', users);
      res.json(updatedUser);
    } else {
      res.status(404).send('User not found');
    }
  } catch (err) {
    res.status(500).send('Internal Server Error');
  }
});

app.delete('/users/:id', async (req, res) => {
  try {
    const users = await readData('./users.json');
    const userId = parseInt(req.params.id, 10);
    const userIndex = users.findIndex((u: { id: number }) => u.id === userId);

    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      await writeData('./users.json', users);
      res.status(204).send();
    } else {
      res.status(404).send('User not found');
    }
  } catch (err) {
    res.status(500).send('Internal Server Error');
  }
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});