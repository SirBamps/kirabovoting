# Voting System - Pure Frontend Demo

A fully functional voting system built with **HTML, CSS, and JavaScript** using localStorage for data persistence. Perfect for GitHub Pages deployment!

## 🚀 Features

- **Admin Panel**
  - Dashboard with real-time statistics
  - Manage positions, candidates, and voters
  - View votes and results with charts
  - Reset voting data

- **Voter Interface**
  - Secure voter authentication
  - Interactive ballot casting
  - Vote preview before submission
  - View submitted ballot

- **Pure Frontend**
  - No backend required
  - No database needed
  - Uses localStorage for data persistence
  - Fully client-side application

## 🌐 Live Demo

Deploy this to GitHub Pages and access it instantly!

## 📦 Installation

### Option 1: GitHub Pages

1. Fork this repository
2. Go to Settings > Pages
3. Select branch and root directory
4. Access via the provided URL

### Option 2: Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/voting-system.git
cd voting-system
```

2. Open with a local server:
```bash
# Using Python
python -m http.server 8000

# Using PHP
php -S localhost:8000

# Using Node.js (http-server)
npx http-server -p 8000
```

3. Open browser: `http://localhost:8000`

### Option 3: Direct File Access

Simply open `index.html` or `admin/index.html` in your browser.

## 🔐 Default Login Credentials

### Admin Login
- URL: `admin/index.html`
- Username: `codeprojects`
- Password: `password`

### Voter Login
- URL: `index.html`
- You need to create voters through the admin panel first
- Voter IDs are auto-generated (format: VTR000001, VTR000002, etc.)

## 📝 How to Use

### For Administrators

1. **Login to Admin Panel**
   - Navigate to `admin/index.html`
   - Use admin credentials

2. **Add Positions**
   - Go to "Positions" menu
   - Click "New" button
   - Enter position details (e.g., President, Vice President)
   - Set maximum votes allowed
   - Set priority (order of display)

3. **Add Candidates**
   - Go to "Candidates" menu
   - Click "New" button
   - Select position
   - Enter candidate information

4. **Add Voters**
   - Go to "Voters" menu
   - Click "New" button
   - System auto-generates Voter ID
   - Enter voter details and password

5. **Monitor Votes**
   - View dashboard for real-time statistics
   - Check "Votes" page for detailed results
   - Charts display vote distribution

### For Voters

1. **Login**
   - Navigate to `index.html`
   - Enter Voter ID and password

2. **Cast Vote**
   - Review all positions and candidates
   - Select your candidates
   - Click "Preview" to review
   - Submit your ballot

3. **View Ballot**
   - After voting, you can view your submitted ballot
   - Cannot vote again in the same election

## 🗂️ Project Structure

```
voting-system/
├── index.html              # Voter login page
├── home.html              # Voter ballot page
├── admin/
│   ├── index.html         # Admin login
│   ├── home.html          # Admin dashboard
│   ├── positions.html     # Manage positions
│   ├── candidates.html    # Manage candidates
│   ├── voters.html        # Manage voters
│   └── votes.html         # View votes/results
├── js/
│   ├── storage.js         # localStorage manager
│   ├── session.js         # Session management
│   └── admin-utils.js     # Admin utilities
├── bower_components/      # Frontend libraries
├── dist/                  # AdminLTE theme
└── plugins/               # UI plugins
```

## 🔧 Technical Details

### Storage Structure

All data is stored in browser's localStorage:

- `admin` - Admin account details
- `positions` - Election positions
- `candidates` - Candidate information
- `voters` - Registered voters
- `votes` - Cast votes
- `config` - System configuration

### Data Persistence

- Data persists across browser sessions
- Clearing browser data will reset the system
- Export/import functionality available in storage.js

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🎨 Customization

### Change Election Title

1. Login as admin
2. Dashboard shows current title
3. Or edit directly in `js/storage.js`:

```javascript
const config = {
    title: 'Your Election Title Here',
    election_year: new Date().getFullYear()
};
```

### Add Demo Data

Initialize with sample data by editing `js/storage.js` `setupDemoData()` method.

### Modify Theme

The project uses AdminLTE theme. Customize in:
- `dist/css/AdminLTE.min.css`
- `dist/css/skins/`

## 🔄 Reset System

### Reset All Data

In browser console:
```javascript
storage.clearAllData();
```

### Reset Votes Only

Admin panel > Votes > Reset Votes button

## 📊 Features Breakdown

### Admin Features
- ✅ User authentication
- ✅ CRUD operations (Positions, Candidates, Voters)
- ✅ Real-time dashboard statistics
- ✅ Vote tallying with charts
- ✅ Data export/import
- ✅ Vote reset functionality

### Voter Features
- ✅ Secure login
- ✅ Interactive ballot interface
- ✅ Vote preview
- ✅ One-time voting restriction
- ✅ Ballot viewing after submission

## 🚫 Limitations

- **Data Storage**: Limited by browser localStorage (usually ~5-10MB)
- **Security**: Not suitable for production elections (client-side only)
- **Persistence**: Data lost if browser cache is cleared
- **Concurrent Access**: No real-time sync between users

## 🎯 Use Cases

This demo is perfect for:
- Learning web development
- Prototyping voting systems
- Small-scale informal polls
- Educational demonstrations
- Portfolio projects

## 🛠️ Development

### Prerequisites
- Modern web browser
- Text editor (VS Code recommended)
- Basic knowledge of HTML/CSS/JavaScript

### Making Changes

1. Edit HTML files for layout changes
2. Modify `js/storage.js` for data logic
3. Update `js/session.js` for authentication
4. Test in browser immediately

### Adding New Features

Follow the existing pattern:
1. Add UI in HTML
2. Create functions in JavaScript
3. Use storage methods for data operations

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 👨‍💻 Credits

- **Original PHP Version**: Based on PHP voting system
- **Converted to Pure Frontend**: JavaScript/localStorage implementation
- **UI Framework**: AdminLTE
- **Icons**: Font Awesome
- **Charts**: Chart.js

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## 🎓 Learning Resources

This project demonstrates:
- localStorage API usage
- Session management
- CRUD operations
- Form handling
- Modal interactions
- Chart integration
- Responsive design

---

**Note**: This is a demonstration project. For production voting systems, use a proper backend with database, encryption, and security measures.

## Quick Start Commands

```bash
# Clone the repo
git clone https://github.com/yourusername/voting-system.git

# Navigate to directory
cd voting-system

# Start local server (choose one)
python -m http.server 8000
# OR
php -S localhost:8000

# Open browser
# Admin: http://localhost:8000/admin/
# Voter: http://localhost:8000/
```

**Happy Voting! 🗳️**
