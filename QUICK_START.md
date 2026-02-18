# Quick Start Guide

## How to Run the Project

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** or **bun** (package manager)

### Step-by-Step Instructions

#### Option 1: Using npm (Recommended)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The app will be available at: `http://localhost:8080`
   - Vite will automatically open it in your default browser
   - Hot Module Replacement (HMR) is enabled - changes will reload automatically

#### Option 2: Using Bun (if you have Bun installed)

1. **Install Dependencies**
   ```bash
   bun install
   ```

2. **Start Development Server**
   ```bash
   bun run dev
   ```

#### Option 3: Using Yarn

1. **Install Dependencies**
   ```bash
   yarn install
   ```

2. **Start Development Server**
   ```bash
   yarn dev
   ```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 8080) |
| `npm run build` | Build for production |
| `npm run build:dev` | Build for development |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

---

## Development Server Details

- **Port:** `8080` (configured in `vite.config.ts`)
- **Host:** `::` (all interfaces)
- **Hot Reload:** Enabled
- **TypeScript:** Enabled with strict mode

---

## Troubleshooting

### Port Already in Use
If port 8080 is already in use, you can:
1. Stop the process using port 8080
2. Or modify `vite.config.ts` to use a different port:
   ```typescript
   server: {
     port: 3000, // or any other port
   }
   ```

### Dependencies Installation Issues
If you encounter issues installing dependencies:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
The project uses TypeScript. If you see type errors:
- Make sure all dependencies are installed
- Check that `tsconfig.json` is properly configured
- Restart your IDE/editor

---

## Project Structure

```
Video App/
├── src/
│   ├── pages/          # Route pages (Index, LessonPlayer, Reviews, etc.)
│   ├── components/     # Reusable UI components
│   ├── context/        # React Context (AppContext)
│   ├── lib/            # API client & utilities
│   └── hooks/          # Custom React hooks
├── public/             # Static assets
└── package.json        # Dependencies & scripts
```

---

## What to Expect

When you run `npm run dev`, you should see:

1. **Terminal Output:**
   ```
   VITE v5.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:8080/
   ➜  Network: use --host to expose
   ```

2. **Browser Opens:** The app will open automatically showing:
   - Home screen with progress bars
   - Lesson list
   - Drawer menu (click hamburger icon)
   - All features working with mock data

3. **Mock Data:** The app currently uses mock data from `src/lib/mockData.ts`:
   - 8 sample lessons
   - 2 sample revisions
   - Mock user (non-premium)
   - Config values (50 free lessons, 4000 target words)

---

## Testing the App

### Try These Features:

1. **Home Screen**
   - View progress bars (lessons & vocabulary)
   - Click "Continuar" button to open current lesson
   - Browse lesson list

2. **Lesson Player**
   - Navigate through 3 steps (ES → EN → Sin subtítulos)
   - Click "Repetir" to increment replay counter
   - Complete lesson on step 3

3. **Drawer Menu**
   - Click hamburger icon (☰) in top-left
   - View lesson list with status indicators
   - Navigate to Reviews or Settings

4. **Reviews Screen**
   - View available SRS revisions
   - Click "Revisar" to open revision player
   - Complete revisions

5. **Paywall**
   - Try accessing a blocked lesson (lesson 4+)
   - Or navigate to `/paywall` directly
   - See premium upgrade flow

---

## Next Steps

1. ✅ **Run the app** - `npm run dev`
2. ✅ **Explore the UI** - Test all features
3. ✅ **Review the code** - Check `FRONTEND_REVIEW.md` for details
4. 🔄 **Backend Integration** - Replace mock API calls in `src/lib/api.ts`

---

## Need Help?

- Check `FRONTEND_REVIEW.md` for detailed implementation review
- Review `README.md` for project overview
- Check `vite.config.ts` for build configuration
- All API calls are in `src/lib/api.ts` (currently mocked)
