import { Tenant, User, Role } from '../store/useStore';

export const sampleTenants: Tenant[] = [
  {
    id: 't1',
    name: 'GĐPT Chánh Đạo',
    logoUrl: 'https://picsum.photos/seed/gdpt1/200/200',
    themeColor: '#2563EB',
    uniqueCode: 'CD001',
  },
  {
    id: 't2',
    name: 'GĐPT Phổ Hiền',
    logoUrl: 'https://picsum.photos/seed/gdpt2/200/200',
    themeColor: '#10B981',
    uniqueCode: 'PH002',
  },
];

export const sampleUsers: User[] = [
  {
    id: 'u1',
    email: 'admin@senhub.vn',
    displayName: 'Nguyễn Văn Admin',
    role: 'ADMIN',
    tenantId: 't1',
  },
  {
    id: 'u2',
    email: 'truong@senhub.vn',
    displayName: 'Lê Văn Trưởng',
    role: 'HUYNH_TRUONG',
    rank: 'Cấp Tín',
    tenantId: 't1',
  },
  {
    id: 'u3',
    email: 'sinh@senhub.vn',
    displayName: 'Trần Thị Sinh',
    role: 'DOAN_SINH',
    tenantId: 't1',
    levelId: 'l1',
  },
];

export interface Level {
  id: string;
  name: string;
  spirit: string;
  order: number;
}

export const sampleLevels: Level[] = [
  { id: 'l1', name: 'Mở Mắt', spirit: 'Hồn nhiên, hiếu thảo', order: 1 },
  { id: 'l2', name: 'Cánh Sen', spirit: 'Vui tươi, hòa nhã', order: 2 },
  { id: 'l3', name: 'Hướng Sen', spirit: 'Tinh tấn, dũng mãnh', order: 3 },
];

export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  type: 'PHAT_PHAP' | 'CHUYEN_MON' | 'VAN_NGHE';
  shortSummary: string;
  fullContent: string;
  mediaUrl?: string;
}

export const sampleLessons: Lesson[] = [
  {
    id: 'ls1',
    levelId: 'l1',
    title: 'Lịch sử GĐPT Việt Nam',
    type: 'PHAT_PHAP',
    shortSummary: 'Lịch sử hình thành và phát triển của GĐPT.',
    fullContent: 'Gia Đình Phật Tử Việt Nam là một tổ chức giáo dục thanh thiếu niên Phật giáo...',
    mediaUrl: 'https://picsum.photos/seed/history/800/400',
  },
  {
    id: 'ls2',
    levelId: 'l1',
    title: 'Nút dây cơ bản',
    type: 'CHUYEN_MON',
    shortSummary: 'Học cách thắt nút dẹt, nút thuyền chài.',
    fullContent: 'Nút dẹt dùng để nối hai đầu dây bằng nhau...',
    mediaUrl: 'https://picsum.photos/seed/knots/800/400',
  },
];
