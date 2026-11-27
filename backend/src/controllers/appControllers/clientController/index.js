import mongoose from 'mongoose';
import createCRUDController from '#/controllers/middlewaresControllers/createCRUDController/index.js';
import summary from './summary.js';
function modelController() {
  const Model = mongoose.model('Client');
  const methods = createCRUDController('Client');

  methods.summary = (req, res) => summary(Model, req, res);
  return methods;
}

export default modelController();
