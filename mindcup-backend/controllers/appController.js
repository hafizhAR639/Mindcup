// Dummy Database
const db = {
  psychologists: [
    // Student Tier - Practicing, Affordable
    {
      id: 1,
      name: 'Vina Santoso',
      vibe: ['Eager', 'Compassionate'],
      tier: 'Student',
      experience: 'Practicing under supervision',
      topic: 'Burnout',
      price: 25,
      bio: 'Psychology student specializing in workplace stress. Provides supervised consultations at an affordable rate.',
    },
    {
      id: 2,
      name: 'Rudi Hartono',
      vibe: ['Attentive', 'Patient'],
      tier: 'Student',
      experience: 'Practicing under supervision',
      topic: 'Anxiety',
      price: 22,
      bio: 'Final year psychology student with special interest in anxiety management techniques.',
    },

    // Junior Tier - 1-3 years experience
    {
      id: 3,
      name: 'Dr. Marcus Wilson',
      vibe: ['Funny', 'Supportive'],
      tier: 'Junior',
      experience: '2 years professional',
      topic: 'Relationship',
      price: 55,
      bio: 'Early career psychologist with strong background in relationship counseling and couples therapy.',
    },
    {
      id: 4,
      name: 'Dr. Siti Nurhaliza',
      vibe: ['Warm', 'Understanding'],
      tier: 'Junior',
      experience: '1.5 years professional',
      topic: 'Quarter-life',
      price: 50,
      bio: 'Specializes in helping young professionals navigate career transitions and life decisions.',
    },

    // Senior Tier - 5-10 years experience
    {
      id: 5,
      name: 'Dr. Emma Chen',
      vibe: ['Empathetic', 'Pragmatic'],
      tier: 'Senior',
      experience: '7 years professional',
      topic: 'Burnout',
      price: 75,
      bio: 'Experienced psychologist specializing in workplace psychology and burnout recovery. Evidence-based approaches.',
    },
    {
      id: 6,
      name: 'Dr. James Rodriguez',
      vibe: ['Calm', 'Evidence-based'],
      tier: 'Senior',
      experience: '6 years professional',
      topic: 'Anxiety',
      price: 70,
      bio: 'Expert in cognitive-behavioral therapy for anxiety disorders. Proven track record with diverse populations.',
    },

    // Expert Tier - 10+ years experience
    {
      id: 7,
      name: 'Dr. Sophia Patel',
      vibe: ['Creative', 'Insightful'],
      tier: 'Expert',
      experience: '12 years professional',
      topic: 'Quarter-life',
      price: 95,
      bio: 'Renowned psychologist with 12+ years experience. Specializes in creative problem-solving for life transitions.',
    },
    {
      id: 8,
      name: 'Prof. Bambang Sutrisno',
      vibe: ['Wise', 'Analytical'],
      tier: 'Expert',
      experience: '15 years professional',
      topic: 'Relationship',
      price: 100,
      bio: 'Professor and clinical psychologist. Authored multiple research papers on relationship dynamics.',
    },
  ],
  cafes: [
    {
      id: 1,
      name: 'The Quiet Corner',
      quietness: 95,
      price: 8,
      location: 'Downtown',
      privacy: 'Private Room',
      privacyLevel: 'Maximum',
      description: 'Dedicated private room for consultations. Soundproof. Maximum privacy guaranteed.',
    },
    {
      id: 2,
      name: 'Cozy Brew',
      quietness: 70,
      price: 6,
      location: 'Midtown',
      privacy: 'Semi-Private Corner',
      privacyLevel: 'Moderate',
      description: 'Secluded corner booth with natural noise barriers. Good for casual conversations.',
    },
    {
      id: 3,
      name: 'Zen Coffee House',
      quietness: 85,
      price: 7,
      location: 'Uptown',
      privacy: 'Private Pod',
      privacyLevel: 'High',
      description: 'Private chat pods designed for consultations. Comfortable and confidential.',
    },
    {
      id: 4,
      name: 'MindfulCafe',
      quietness: 92,
      price: 9,
      location: 'Arts District',
      privacy: 'Private Room',
      privacyLevel: 'Maximum',
      description: 'Purpose-built consultation rooms with comfortable furniture. Ethically compliant space.',
    },
  ],
  bookings: [],
};

// Import encryption utility (AES-256-GCM)
const { encryptData } = require('../utils/encryption');

// Encrypt session notes securely
function encryptSessionNotes(notes) {
  return encryptData(notes);
}

// Generate unique Coffee Voucher Code
function generateCoffeeVoucherCode() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `MINDCUP-${timestamp}-${random}`;
}

// Get all psychologists (filter by topic and tier)
exports.getPsychologists = (req, res) => {
  const { topic, tier } = req.query;
  let filtered = db.psychologists;

  if (topic) {
    filtered = filtered.filter(
      (p) => p.topic.toLowerCase() === topic.toLowerCase()
    );
  }
  if (tier) {
    filtered = filtered.filter(
      (p) => p.tier.toLowerCase() === tier.toLowerCase()
    );
  }

  res.json({
    success: true,
    data: filtered,
  });
};

// Get all cafes (filter by quietness level)
exports.getCafes = (req, res) => {
  const { minQuietness } = req.query;
  let filtered = db.cafes;

  if (minQuietness) {
    filtered = filtered.filter((c) => c.quietness >= parseInt(minQuietness));
  }

  res.json({
    success: true,
    data: filtered,
  });
};

// Create a booking with bundle logic
exports.createBooking = (req, res) => {
  const {
    psychologistId,
    cafeId,
    userName,
    sessionNotes,
  } = req.body;

  // Get userId from authenticated request
  const userId = req.user?.id;
  const userEmail = req.user?.email;

  // Validate input
  if (!psychologistId || !cafeId || !userName) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: psychologistId, cafeId, userName',
    });
  }

  // Find psychologist and cafe
  const psychologist = db.psychologists.find((p) => p.id === psychologistId);
  const cafe = db.cafes.find((c) => c.id === cafeId);

  if (!psychologist || !cafe) {
    return res.status(404).json({
      success: false,
      message: 'Psychologist or Cafe not found',
    });
  }

  // Calculate total price
  const consultationPrice = psychologist.price;
  const lattePrice = cafe.price;
  const totalPrice = consultationPrice + lattePrice;

  // Generate Coffee Voucher Code (Bundle Logic)
  const coffeeVoucherCode = generateCoffeeVoucherCode();

  // Encrypt session notes if provided
  let encryptedNotes = null;
  if (sessionNotes) {
    encryptedNotes = encryptSessionNotes(sessionNotes);
  }

  // Create booking
  const booking = {
    id: db.bookings.length + 1,
    userId,
    userEmail,
    psychologist: psychologist.name,
    psychologistId,
    cafe: cafe.name,
    cafeId,
    userName,
    consultationPrice,
    lattePrice,
    totalPrice,
    coffeeVoucherCode,
    encryptedNotes,
    bookingDate: new Date().toISOString(),
    status: 'confirmed',
  };

  // Save to database
  db.bookings.push(booking);

  res.status(201).json({
    success: true,
    message: 'Booking created successfully!',
    data: booking,
  });
};

// Get all bookings
exports.getBookings = (req, res) => {
  res.json({
    success: true,
    count: db.bookings.length,
    data: db.bookings,
  });
};
