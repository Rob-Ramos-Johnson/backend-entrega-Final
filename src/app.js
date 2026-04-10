import express from 'express';
import { connectDB } from './config/db.js';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';

import handlebars from 'express-handlebars';

const app = express();

//  MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  HANDLEBARS
app.engine('handlebars', handlebars.engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

//  ROUTES API
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

//  VIEWS
app.use('/', viewsRouter);

//  HOME (opcional pero limpio)
app.get('/', (req, res) => {
  res.redirect('/products');
});

//  DB
connectDB();

//  SERVER
app.listen(3000, () => console.log('🚀 Server ON'));