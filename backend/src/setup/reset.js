import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: '.env' });
dotenv.config({ path: '.env.local' });

mongoose.connect(process.env.DATABASE);

async function deleteData() {
  const { default: Admin } = await import('../models/coreModels/Admin.js');
  const { default: AdminPassword } = await import('../models/coreModels/AdminPassword.js');
  const { default: Setting } = await import('../models/coreModels/Setting.js');

  await Admin.deleteMany();
  await AdminPassword.deleteMany();
  console.log('👍 Admin Deleted. To setup demo admin data, run\n\n\t npm run setup\n\n');
  await Setting.deleteMany();
  console.log('👍 Setting Deleted. To setup Setting data, run\n\n\t npm run setup\n\n');

  process.exit();
}

deleteData();
