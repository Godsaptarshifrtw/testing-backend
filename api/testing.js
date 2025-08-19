// Simple in-memory CRUD API for Vercel (Node.js)
// File: api/testing.js

let items = [];

module.exports = async (req, res) => {
  const { method } = req;
  const id = req.query.id;

  switch (method) {
    case 'GET':
      if (id) {
        const item = items.find(i => i.id === id);
        if (item) return res.status(200).json(item);
        return res.status(404).json({ error: 'Not found' });
      }
      return res.status(200).json(items);
    case 'POST':
      const newItem = { id: Date.now().toString(), ...req.body };
      items.push(newItem);
      return res.status(201).json(newItem);
    case 'PUT':
      if (!id) return res.status(400).json({ error: 'ID required' });
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return res.status(404).json({ error: 'Not found' });
      items[idx] = { ...items[idx], ...req.body };
      return res.status(200).json(items[idx]);
    case 'DELETE':
      if (!id) return res.status(400).json({ error: 'ID required' });
      items = items.filter(i => i.id !== id);
      return res.status(204).end();
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
};
