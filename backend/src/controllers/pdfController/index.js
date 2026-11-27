import pug from 'pug';
import fs from 'fs';
import path from 'path';
import moment from 'moment';
import puppeteer from 'puppeteer';
import dotenv from 'dotenv';

import { loadSettings } from '#/middlewares/settings/index.js';
import useLanguage from '#/locale/useLanguage.js';
import { useMoney, useDate } from '#/settings/index.js';

dotenv.config({ path: '.env' });
dotenv.config({ path: '.env.local' });

const pugFiles = ['invoice', 'offer', 'quote', 'payment'];

let browserPromise;

const getBrowser = () => {
  if (!browserPromise) {
    browserPromise = puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
  return browserPromise;
};

export const generatePdf = async (
  modelName,
  info = { filename: 'pdf_file', format: 'A5', targetLocation: '' },
  result,
  callback
) => {
  try {
    const { targetLocation } = info;

    // if PDF already exists, then delete it and create a new PDF
    if (fs.existsSync(targetLocation)) {
      fs.unlinkSync(targetLocation);
    }

    // render pdf html

    if (pugFiles.includes(modelName.toLowerCase())) {
      // Compile Pug template

      const settings = await loadSettings();
      const selectedLang = settings['idurar_app_language'];
      const translate = useLanguage({ selectedLang });

      const {
        currency_symbol,
        currency_position,
        decimal_sep,
        thousand_sep,
        cent_precision,
        zero_format,
      } = settings;

      const { moneyFormatter } = useMoney({
        settings: {
          currency_symbol,
          currency_position,
          decimal_sep,
          thousand_sep,
          cent_precision,
          zero_format,
        },
      });
      const { dateFormat } = useDate({ settings });

      settings.public_server_file = process.env.PUBLIC_SERVER_FILE;

      const htmlContent = pug.renderFile('src/pdf/' + modelName + '.pug', {
        model: result,
        settings,
        translate,
        dateFormat,
        moneyFormatter,
        moment: moment,
      });

      const browser = await getBrowser();
      const page = await browser.newPage();
      try {
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        fs.mkdirSync(path.dirname(targetLocation), { recursive: true });
        await page.pdf({
          path: targetLocation,
          format: info.format,
          landscape: false,
          margin: {
            top: '10mm',
            right: '10mm',
            bottom: '10mm',
            left: '10mm',
          },
          printBackground: true,
        });
      } finally {
        await page.close();
      }

      if (callback) await callback();
    }
  } catch (error) {
    throw new Error(error);
  }
};

export default { generatePdf };
