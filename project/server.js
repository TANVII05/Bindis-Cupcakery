// import express from 'express';
// import mysql from 'mysql2/promise';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import cookieParser from 'cookie-parser';
// import { fileURLToPath } from 'url';
// import { dirname, join } from 'path';

// const __dirname = dirname(fileURLToPath(import.meta.url));
// const app = express();
// const port = 3000;

// // Middleware
// app.use(express.json());
// app.use(express.static('public'));
// app.use(cookieParser());

// // Database connection
// const pool = mysql.createPool({
//   host: 'localhost',
//   user: 'root',
//   password: '',
//   database: 'OnlineOrderApp',
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// // Authentication middleware
// const authenticateToken = (req, res, next) => {
//   const token = req.cookies.token;
//   if (!token) return res.status(401).json({ error: 'Unauthorized' });

//   jwt.verify(token, 'your_jwt_secret', (err, user) => {
//     if (err) return res.status(403).json({ error: 'Invalid token' });
//     req.user = user;
//     next();
//   });
// };

// // Routes
// app.post('/api/register', async (req, res) => {
//   try {
//     const { username, password, email } = req.body;
//     const hashedPassword = await bcrypt.hash(password, 10);
    
//     const [result] = await pool.execute(
//       'INSERT INTO Users (Username, Password, Email) VALUES (?, ?, ?)',
//       [username, hashedPassword, email]
//     );
    
//     res.json({ message: 'User registered successfully' });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.post('/api/login', async (req, res) => {
//   try {
//     const { username, password } = req.body;
    
//     const [users] = await pool.execute(
//       'SELECT * FROM Users WHERE Username = ?',
//       [username]
//     );
    
//     if (users.length === 0) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
    
//     const user = users[0];
//     const validPassword = await bcrypt.compare(password, user.Password);
    
//     if (!validPassword) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
    
//     const token = jwt.sign({ id: user.UserID }, 'your_jwt_secret', { expiresIn: '1h' });
//     res.cookie('token', token, { httpOnly: true });
//     res.json({ message: 'Login successful' });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.get('/api/products', async (req, res) => {
//   try {
//     const [products] = await pool.execute('SELECT * FROM Products');
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.post('/api/orders', authenticateToken, async (req, res) => {
//   try {
//     const { products } = req.body;
//     const userId = req.user.id;
    
//     const [orderResult] = await pool.execute(
//       'INSERT INTO Orders (UserID, TotalAmount) VALUES (?, 0)',
//       [userId]
//     );
    
//     const orderId = orderResult.insertId;
    
//     for (const product of products) {
//       await pool.execute(
//         'INSERT INTO OrderDetails (OrderID, ProductID, Quantity, SubTotal) VALUES (?, ?, ?, ?)',
//         [orderId, product.id, product.quantity, product.price * product.quantity]
//       );
//     }
    
//     res.json({ message: 'Order placed successfully' });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.get('*', (req, res) => {
//   res.sendFile(join(__dirname, 'public', 'index.html'));
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });