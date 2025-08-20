import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import { connectDB } from './db.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middlewares/errors.js';
import { config } from './config.js';
import { scheduleDeactivation } from './jobs/deactivateStaleDevices.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/', routes);
app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
  scheduleDeactivation();
  app.listen(config.port, () => console.log(`API running on :${config.port}`));
});
