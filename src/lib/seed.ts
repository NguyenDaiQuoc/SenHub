import { db, auth } from './firebase';
import { collection, addDoc, setDoc, doc, serverTimestamp, getDocs, query, where } from 'firebase/firestore';

export const seedInitialData = async () => {
  try {
    // 1. Check if tenant already exists
    const tenantQuery = query(collection(db, 'tenants'), where('tenantCode', '==', 'GDPT001'));
    const tenantSnap = await getDocs(tenantQuery);
    
    if (!tenantSnap.empty) {
      console.log('Initial data already seeded.');
      alert('Data already exists. Use tenant code: GDPT001');
      return;
    }

    // 2. Create Tenant
    const tenantRef = await addDoc(collection(db, 'tenants'), {
      tenantCode: 'GDPT001',
      name: 'GĐPT Chánh Đạo',
      logoUrl: 'https://picsum.photos/seed/gdpt/200/200',
      themeColor: '#10B981', // Emerald
      createdAt: serverTimestamp(),
    });

    // 3. Create Levels
    const levels = [
      { id: 'mo-mat', title: 'Mở Mắt', spirit: 'Hồn nhiên, hiếu thảo', order: 1 },
      { id: 'canh-sen', title: 'Cánh Sen', spirit: 'Vui tươi, hòa nhã', order: 2 },
      { id: 'huong-sen', title: 'Hướng Sen', spirit: 'Tinh tấn, dũng mãnh', order: 3 },
      { id: 'huong-dao', title: 'Hướng Đạo', spirit: 'Phụng sự, hy sinh', order: 4 },
    ];

    for (const level of levels) {
      await setDoc(doc(db, 'levels', level.id), {
        ...level,
        createdAt: serverTimestamp(),
      });
    }

    // 4. Create Lessons
    const lessons = [
      {
        levelId: 'mo-mat',
        title: 'Lịch sử GĐPT Việt Nam',
        type: 'Phật pháp',
        spirit: 'Biết ơn nguồn cội',
        shortContent: 'Lịch sử hình thành và phát triển của GĐPT.',
        fullContent: 'GĐPT Việt Nam được hình thành từ những năm 1930...',
        mediaUrls: ['https://picsum.photos/seed/history/800/400'],
      },
      {
        levelId: 'mo-mat',
        title: 'Nút dây cơ bản',
        type: 'Chuyên môn',
        spirit: 'Tháo vát, nhanh nhẹn',
        shortContent: 'Học cách thắt nút dẹt, nút thuyền chài.',
        fullContent: 'Nút dẹt dùng để nối hai đầu dây bằng nhau...',
        mediaUrls: ['https://picsum.photos/seed/knots/800/400'],
      },
    ];

    for (const lesson of lessons) {
      await addDoc(collection(db, 'lessons'), {
        ...lesson,
        createdAt: serverTimestamp(),
      });
    }

    // 5. Create Chat Room
    await addDoc(collection(db, 'chatRooms'), {
      name: 'Phòng sinh hoạt chung',
      tenantCode: 'GDPT001',
      type: 'UNIT',
      members: [],
      createdAt: serverTimestamp(),
    });

    console.log('Seed data successfully created!');
    alert('Initial data seeded successfully! Use tenant code: GDPT001');
  } catch (error) {
    console.error('Error seeding data:', error);
    alert('Failed to seed data.');
  }
};
