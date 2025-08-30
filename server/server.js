import express from 'express';
import cors from 'cors';
import "dotenv/config";
import connectDB from './config/db.js';
import './config/instrument.js';
import * as Sentry from "@sentry/node";
import { clerkWebhook } from './controller/webhooks.js';

//initialize Express
const app = express();
 

//connection to darabase
await connectDB()
//
//middlewares
app.use(cors());
app.use(express.json());


//routes
app.get('/', (req, res) => {
    res.send('API is running....');
});
 app.get('/debug-sentry', function mainHandler(req, res) {
   throw new Error("My first Sentry error!");
 });

 app.post('/webhook', clerkWebhook);
//PORT
const PORT = process.env.PORT || 5000;

Sentry.setupExpressErrorHandler(app);

app.listen(PORT, console.log(`Server running on PORT ${PORT}`));
