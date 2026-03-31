export type Role = 'ADMIN' | 'HUYNH_TRUONG' | 'DOAN_SINH';

export interface Tenant {
  id: string;
  tenantCode: string;
  name: string;
  logoUrl?: string;
  themeColor: string;
  createdAt: any;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: Role;
  rank?: string;
  tenantCode: string;
  levelId?: string;
  createdAt: any;
}

export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  type: 'Phật pháp' | 'Chuyên môn' | 'Văn nghệ';
  spirit?: string;
  fullContent?: string;
  shortContent?: string;
  mediaUrls?: string[];
  createdAt: any;
}

export interface ChatRoom {
  id: string;
  name: string;
  tenantCode?: string;
  members?: string[];
  type: 'UNIT' | 'CROSS_UNIT';
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderUid: string;
  senderName?: string;
  content: string;
  timestamp: any;
}

export interface Level {
  id: string;
  name: string;
  description: string;
  order: number;
}
