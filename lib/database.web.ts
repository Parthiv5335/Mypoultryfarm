// This is a mock database for web preview. It uses an in-memory store.

let memoryDb: { [key: string]: any[] } = {
  profiles: [],
  batches: [],
  daily_records: [],
};

const MOCK_USER_PHONE = '1234567890';

// Pre-populate with some data for a better preview experience
const bootstrapMockData = () => {
    // Add a mock user if not present
    if (!memoryDb.profiles.find(p => p.phone === MOCK_USER_PHONE)) {
        memoryDb.profiles.push({
            phone: MOCK_USER_PHONE,
            name: 'Web User',
            pinHash: 'mockHash',
            pinSalt: 'mockSalt',
            createdAt: new Date().toISOString()
        });
    }

    // Add mock batches if not present
    if (memoryDb.batches.length === 0) {
        memoryDb.batches.push(
            {
                id: 'mock-batch-1',
                userId: MOCK_USER_PHONE,
                name: 'Summer Batch 2025',
                initialCount: 1000,
                startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
                breed: 'Cobb 500',
                status: 'active',
                createdAt: new Date().toISOString(),
                liveBirds: 985,
                age: 15,
                fcr: 1.25
            },
            {
                id: 'mock-batch-2',
                userId: MOCK_USER_PHONE,
                name: 'Winter Batch 2024',
                initialCount: 800,
                startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
                breed: 'Ross 308',
                status: 'closed',
                createdAt: new Date().toISOString(),
                liveBirds: 0,
                age: 45,
                fcr: 1.78
            }
        );
    }
};

export const initDatabase = async () => {
  bootstrapMockData();
  console.log('In-memory database initialized for web preview.');
};

export const getProfile = async (phone: string) => {
  return memoryDb.profiles.find(p => p.phone === phone) || null;
};

export const getBatchesForUser = async (userId: string, activeOnly = false) => {
  let userBatches = memoryDb.batches.filter(b => b.userId === userId);
  if (activeOnly) {
      userBatches = userBatches.filter(b => b.status === 'active');
  }
  return userBatches;
};

export const createBatch = async (data: { name: string; initialCount: number; startDate: string; breed: string; notes: string; }, userId: string) => {
    const id = `mock-batch-${Date.now()}`;
    const newBatch = {
        id,
        userId,
        ...data,
        status: 'active',
        createdAt: new Date().toISOString(),
        liveBirds: data.initialCount,
        age: 0,
        fcr: 0
    };
    memoryDb.batches.push(newBatch);
    return id;
};

export const createDailyEntry = async (data: any, userId: string) => {
    const id = `mock-entry-${Date.now()}`;
    const newEntry = {
        id,
        userId,
        ...data,
        createdAt: new Date().toISOString(),
    };
    memoryDb.daily_records.push(newEntry);
    console.log("New daily entry added to memory DB:", newEntry);
    return id;
}

export const executeSql = async (query: string, params: any[] = []): Promise<any> => {
  console.log('Mock executeSql called. Operation handled by specific functions.', { query, params });
  // This function is a placeholder for the native version.
  // Logic is handled in the specific mock functions above.
  if (query.includes('INSERT INTO profiles')) {
    const profile = { phone: params[0], name: params[1], pinHash: params[2], pinSalt: params[3], createdAt: params[4] };
    memoryDb.profiles.push(profile);
  }
  return { rows: { _array: [], length: 0, item: () => null }, insertId: Date.now() };
};

// Mock backup/restore functions for web
export const exportAllData = async (userId: string) => {
    throw new Error("Export not supported in web preview.");
};

export const importData = async (data: { [key: string]: any[] }, mode: 'replace' | 'merge', userId: string) => {
    throw new Error("Import not supported in web preview.");
};
