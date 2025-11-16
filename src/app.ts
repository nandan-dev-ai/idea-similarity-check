import express from 'express';
import { json } from 'body-parser';
import { setRoutes } from './routes';

const app = express();

// Middleware
app.use(json());

// Routes
setRoutes(app);

export default app;