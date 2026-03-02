const Slider = require('./models/Slider');
const Activity = require('./models/Activity');
const Project = require('./models/Project');
const Committee = require('./models/Committee');
const Gallery = require('./models/Gallery');
const Media = require('./models/Media');
const Report = require('./models/Report');
const Donor = require('./models/Donor');
const Settings = require('./models/Settings');
const Stats = require('./models/Stats');

const seedData = async () => {
  try {
    // Slider
    const sliderCount = await Slider.countDocuments();
    if (sliderCount === 0) {
      await Slider.insertMany([
        { url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200', caption: 'Empowering Communities', active: true, order: 0 },
        { url: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200', caption: 'Education for All', active: true, order: 1 },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1200', caption: 'Building Better Futures', active: true, order: 2 }
      ]);
      console.log('Seeded Sliders');
    }

    // Activities
    const activityCount = await Activity.countDocuments();
    if (activityCount === 0) {
      await Activity.insertMany([
        { title: 'Free Medical Camp', category: 'Healthcare', year: '2024', description: 'Provided free medical checkups to 500+ villagers in rural areas.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600', date: new Date('2024-03-15') },
        { title: 'School Supply Drive', category: 'Education', year: '2024', description: 'Distributed school kits to 200 underprivileged children.', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600', date: new Date('2024-02-10') },
        { title: 'Tree Plantation Drive', category: 'Environment', year: '2023', description: 'Planted 1000 trees across 5 villages for environmental conservation.', image: 'https://images.unsplash.com/photo-1542601906897-ecd8d00f27db?w=600', date: new Date('2023-08-20') }
      ]);
      console.log('Seeded Activities');
    }

    // Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany([
        { title: 'Clean Water Initiative', status: 'ongoing', objective: 'Provide clean drinking water to 10 villages', budget: '₹5,00,000', location: 'Telangana', timeline: '2024-2025', description: 'Installing water purification systems and educating communities.', image: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=600' },
        { title: 'Digital Literacy Program', status: 'ongoing', objective: 'Teach digital skills to rural youth', budget: '₹2,50,000', location: 'Andhra Pradesh', timeline: '2023-2024', description: 'Setting up computer labs and training rural youth in digital skills.', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600' },
        { title: 'Women Empowerment', status: 'completed', objective: 'Skill development for 100 women', budget: '₹1,50,000', location: 'Hyderabad', timeline: '2022-2023', description: 'Vocational training completed successfully.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600' }
      ]);
      console.log('Seeded Projects');
    }

    // Committee
    const committeeCount = await Committee.countDocuments();
    if (committeeCount === 0) {
      await Committee.insertMany([
        { name: 'Dr. Ravi Kumar', designation: 'President', bio: 'PhD in Social Work with 20+ years of community service experience.', email: 'ravi@spoorthy.org', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300', order: 0 },
        { name: 'Priya Sharma', designation: 'Secretary', bio: 'Masters in Public Administration, dedicated to transparent governance.', email: 'priya@spoorthy.org', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b283?w=300', order: 1 },
        { name: 'Suresh Reddy', designation: 'Treasurer', bio: 'Chartered Accountant ensuring financial accountability and compliance.', email: 'suresh@spoorthy.org', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300', order: 2 },
        { name: 'Anitha Devi', designation: 'Joint Secretary', bio: 'Social activist with 15 years of grassroots development work.', email: 'anitha@spoorthy.org', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300', order: 3 }
      ]);
      console.log('Seeded Committee');
    }

    // Gallery
    const galleryCount = await Gallery.countDocuments();
    if (galleryCount === 0) {
      await Gallery.insertMany([
        { url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600', category: 'Events', caption: 'Annual Community Day 2024' },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600', category: 'Healthcare', caption: 'Medical Camp - March 2024' },
        { url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600', category: 'Education', caption: 'School Supply Distribution' },
        { url: 'https://images.unsplash.com/photo-1542601906897-ecd8d00f27db?w=600', category: 'Environment', caption: 'Tree Plantation Drive' },
        { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600', category: 'Women', caption: 'Women Empowerment Workshop' },
        { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600', category: 'Healthcare', caption: 'Health Awareness Program' }
      ]);
      console.log('Seeded Gallery');
    }

    // Media
    const mediaCount = await Media.countDocuments();
    if (mediaCount === 0) {
      await Media.insertMany([
        { title: 'Spoorthy NGO Featured in Times of India', date: new Date('2024-01-15'), source: 'Times of India', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600' },
        { title: 'Award for Best NGO 2023', date: new Date('2023-12-10'), source: 'Deccan Chronicle', image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600' }
      ]);
      console.log('Seeded Media');
    }

    // Reports
    const reportCount = await Report.countDocuments();
    if (reportCount === 0) {
      await Report.insertMany([
        { title: 'Annual Report 2023-24', year: '2024', type: 'Annual Report' },
        { title: 'Audit Statement 2022-23', year: '2023', type: 'Audit' },
        { title: 'Project Report - Clean Water', year: '2024', type: 'Project Report' }
      ]);
      console.log('Seeded Reports');
    }

    // Donors
    const donorCount = await Donor.countDocuments();
    if (donorCount === 0) {
      await Donor.insertMany([
        { name: 'Rajesh Gupta', amount: 10000, anonymous: false, year: '2024', date: new Date('2024-03-01') },
        { name: 'Anonymous', amount: 5000, anonymous: true, year: '2024', date: new Date('2024-02-15') },
        { name: 'Lakshmi Foundation', amount: 50000, anonymous: false, year: '2024', date: new Date('2024-01-20') },
        { name: 'Vijay Kumar', amount: 2500, anonymous: false, year: '2023', date: new Date('2023-12-05') }
      ]);
      console.log('Seeded Donors');
    }

    // Settings
    const settingsCount = await Settings.countDocuments();
    if (settingsCount === 0) {
      await Settings.create({
        upiId: 'spoorthy@upi',
        upiName: 'Spoorthy NGO',
        orgName: 'Spoorthy NGO',
        tagline: 'Empowering Lives, Building Futures',
        suggestedAmounts: [500, 1000, 2500, 5000, 10000]
      });
      console.log('Seeded Settings');
    }

    // Stats
    const statsCount = await Stats.countDocuments();
    if (statsCount === 0) {
      await Stats.create({
        projects: '25',
        volunteers: '150',
        fundsRaised: '₹25L+',
        beneficiaries: '5000+'
      });
      console.log('Seeded Stats');
    }

  } catch (err) {
    console.error('Error seeding data:', err);
  }
};

module.exports = seedData;
