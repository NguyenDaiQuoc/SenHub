import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Sample Data (In-memory "Database")
  const tenants = [
    { id: 't1', name: 'GĐPT Chánh Đạo', logoUrl: 'https://picsum.photos/seed/gdpt1/200/200', themeColor: '#2563EB', uniqueCode: 'CD001' },
    { id: 't2', name: 'GĐPT Phổ Hiền', logoUrl: 'https://picsum.photos/seed/gdpt2/200/200', themeColor: '#10B981', uniqueCode: 'PH002' },
  ];

  const users = [
    { id: 'u1', email: 'admin@senhub.vn', password: 'password', displayName: 'Nguyễn Văn Admin', role: 'ADMIN', tenantId: 't1' },
    { id: 'u2', email: 'truong@senhub.vn', password: 'password', displayName: 'Lê Văn Trưởng', role: 'HUYNH_TRUONG', rank: 'Cấp Tín', tenantId: 't1' },
    { id: 'u3', email: 'sinh@senhub.vn', password: 'password', displayName: 'Trần Thị Sinh', role: 'DOAN_SINH', tenantId: 't1', levelId: 'l1' },
  ];

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/auth/tenant", (req, res) => {
    const { code } = req.body;
    const tenant = tenants.find(t => t.uniqueCode.toUpperCase() === code?.toUpperCase());
    if (tenant) {
      res.json(tenant);
    } else {
      res.status(404).json({ message: "Tenant not found" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password, tenantId } = req.body;
    const user = users.find(u => u.email === email && u.password === password && u.tenantId === tenantId);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.get("/api/lessons", (req, res) => {
    // Return sample lessons
    res.json([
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
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
