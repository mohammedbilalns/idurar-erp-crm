import express from 'express';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import coreAuthRouter from './routes/coreRoutes/coreAuth.js';
import coreApiRouter from './routes/coreRoutes/coreApi.js';
import coreDownloadRouter from './routes/coreRoutes/coreDownloadRouter.js';
import corePublicRouter from './routes/coreRoutes/corePublicRouter.js';
import adminAuth from './controllers/coreControllers/adminAuth/index.js';
import errorHandlers from './handlers/errorHandlers.js';
import erpApiRouter from './routes/appRoutes/appApi.js';
//import fileUpload from 'express-fileupload';
// create our Express app
const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(compression());

// // default options
// app.use(fileUpload());

// Here our API Routes

app.use('/api', coreAuthRouter);
app.use('/api', adminAuth.isValidAuthToken, coreApiRouter);
app.use('/api', adminAuth.isValidAuthToken, erpApiRouter);
app.use('/download', coreDownloadRouter);
app.use('/public', corePublicRouter);

// If that above routes didnt work, we 404 them and forward to error handler
app.use(errorHandlers.notFound);

// production error handler
app.use(errorHandlers.productionErrors);

// done! we export it so we can start the site in start.js
export default app;
