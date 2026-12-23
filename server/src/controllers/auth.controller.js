import bcrypt from "bcryptjs";
import AuthModel from "../models/auth.model.js";

const AuthController = {
  async register(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password)
        return res.status(400).json({ error: "Missing credentials" });

      const hash = await bcrypt.hash(password, 10);
      const user = await AuthModel.createUser(username, hash);

      res.status(201).json({ message: "User created", user });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { username, password } = req.body;
      const user = await AuthModel.findByUsername(username);

      if (!user) return res.status(401).json({ error: "Invalid credentials" });

      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) return res.status(401).json({ error: "Invalid credentials" });

      res.json({ message: "Login successful", user: { id: user.id, username } });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

export default AuthController;
