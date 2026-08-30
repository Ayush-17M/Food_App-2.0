// Frontend-only mock "user table". In a real app this would live in a
// database; here it's just an in-memory + localStorage-seeded list so the
// mock auth flow has something to check against.
export const seedUsers = [
  { id: 'u1', name: 'Aditi Sharma', email: 'aditi@example.com', password: 'password123', phone: '+91 98765 43210', role: 'USER' },
  { id: 'rest1', name: 'Neha Kapoor', restaurantId: 'r1', restaurantName: 'Basil & Bone', email: 'owner@basilandbone.com', password: 'password123', phone: '+91 91234 56789', role: 'RESTAURANT' },
];
