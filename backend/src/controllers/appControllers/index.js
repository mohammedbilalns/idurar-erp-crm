import createCRUDController from '#/controllers/middlewaresControllers/createCRUDController/index.js';
import { routesList } from '#/models/utils/index.js';
import { globSync } from 'glob';
import path from 'path';

const pattern = './src/controllers/appControllers/*/**/';
const controllerDirectories = globSync(pattern).map((filePath) => {
  return path.basename(filePath);
});

const appControllers = async () => {
  const controllers = {};
  const hasCustomControllers = [];

  for (const controllerName of controllerDirectories) {
    try {
      const mod = await import(`#/controllers/appControllers/${controllerName}/index.js`);
      const customController = mod.default ?? mod;

      if (customController) {
        hasCustomControllers.push(controllerName);
        controllers[controllerName] = customController;
      }
    } catch (err) {
      throw new Error(err.message);
    }
  }

  routesList.forEach(({ modelName, controllerName }) => {
    if (!hasCustomControllers.includes(controllerName)) {
      controllers[controllerName] = createCRUDController(modelName);
    }
  });

  return controllers;
};

const controllers = await appControllers();
export default controllers;
