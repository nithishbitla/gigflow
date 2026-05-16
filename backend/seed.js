require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Lead = require('./models/Lead');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await Lead.deleteMany({});

  const admin = await User.create({
    name: 'Ritik Yadav', email: 'ritik@servicehive.tech',
    password: 'Admin@123', role: 'admin',
  });

  const leads = [
    { name:'Priya Sharma',  email:'priya@ex.com',  phone:'9876543210', role:'Full Stack Developer', source:'LinkedIn', stage:'Applied',   fitScore:72, tags:['React','Node.js'] },
    { name:'Arjun Mehta',   email:'arjun@ex.com',  phone:'9876543211', role:'Backend Engineer',     source:'Referral', stage:'Applied',   fitScore:85, tags:['Python','MongoDB'] },
    { name:'Sneha Nair',    email:'sneha@ex.com',  phone:'9876543212', role:'UI Designer',          source:'Indeed',   stage:'Applied',   fitScore:61, tags:['Figma','CSS'] },
    { name:'Dev Patel',     email:'dev@ex.com',    phone:'9876543213', role:'Full Stack Developer', source:'LinkedIn', stage:'Screening', fitScore:91, tags:['React','AWS'] },
    { name:'Anika Roy',     email:'anika@ex.com',  phone:'9876543214', role:'DevOps Engineer',      source:'Referral', stage:'Screening', fitScore:78, tags:['Docker','CI/CD'] },
    { name:'Rohit Jain',    email:'rohit@ex.com',  phone:'9876543215', role:'Frontend Developer',   source:'LinkedIn', stage:'Interview', fitScore:88, tags:['Vue','TypeScript'], interviewDate: new Date(Date.now() + 2*24*60*60*1000) },
    { name:'Meena Kaur',    email:'meena@ex.com',  phone:'9876543216', role:'Backend Engineer',     source:'Direct',   stage:'Interview', fitScore:95, tags:['Go','PostgreSQL'] },
    { name:'Yash Gupta',    email:'yash@ex.com',   phone:'9876543217', role:'ML Engineer',          source:'LinkedIn', stage:'Offer',     fitScore:82, tags:['Python','TensorFlow'] },
    { name:'Ritika Sen',    email:'ritika@ex.com', phone:'9876543218', role:'Full Stack Developer', source:'Referral', stage:'Hired',     fitScore:90, tags:['React','Node.js'] },
    { name:'Karan Bose',    email:'karan@ex.com',  phone:'9876543219', role:'QA Engineer',          source:'Indeed',   stage:'Applied',   fitScore:65, tags:['Selenium'] },
  ];

  await Lead.insertMany(leads.map(l => ({ ...l, assignedTo: admin._id })));

  console.log('✅ Seed complete — admin: ritik@servicehive.tech / Admin@123');
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
