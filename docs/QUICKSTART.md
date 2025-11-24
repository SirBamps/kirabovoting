# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Access the System

Choose your entry point:

**Option A: Setup Page (Recommended for first time)**
```
Open: setup.html
```

**Option B: Direct Access**
- Admin: `admin/index.html`
- Voter: `index.html`

### Step 2: Initialize Demo Data

1. Click "Initialize with Demo Data" on setup page
2. OR manually add data through admin panel

### Step 3: Login and Explore

**Admin Access:**
- Username: `codeprojects`
- Password: `password`

**Voter Access (if demo data loaded):**
- Voter ID: `VTR000001` to `VTR000010`
- Password: `voter123`

---

## 📖 Common Tasks

### As Admin

**Add a Position:**
1. Login to admin panel
2. Go to "Positions" menu
3. Click "New" button
4. Fill in details (Description, Max Votes, Priority)
5. Click "Save"

**Add a Candidate:**
1. Go to "Candidates" menu
2. Click "New" button
3. Select position
4. Enter candidate details
5. Click "Save"

**Add a Voter:**
1. Go to "Voters" menu
2. Click "New" button
3. System auto-generates Voter ID
4. Enter name and password
5. Click "Save"
6. Share Voter ID and password with the voter

**View Results:**
1. Go to "Dashboard" for overview
2. Go to "Votes" for detailed tallies
3. Charts show vote distribution

**Reset Votes:**
1. Go to "Votes" page
2. Click "Reset Votes" button
3. Confirm action

### As Voter

**Cast Your Vote:**
1. Login with your Voter ID and password
2. Review all positions and candidates
3. Select your preferred candidates
4. Click "Preview" button
5. Review your selections
6. Click "Submit Ballot"
7. Done! You've voted

**View Your Ballot:**
- After voting, click "View Ballot" button
- Shows all your selected candidates

---

## 💾 Data Management

### Where is Data Stored?
- All data is stored in browser's localStorage
- Data persists across sessions
- Clearing browser data will reset system

### Export Data (Manual)
Open browser console and run:
```javascript
console.log(JSON.stringify(storage.exportData(), null, 2));
```
Copy the output to save your data.

### Import Data (Manual)
```javascript
const data = { /* paste exported data here */ };
storage.importData(data);
```

### Reset Everything
```javascript
storage.clearAllData();
location.reload();
```

---

## 🔑 Default Accounts

### Admin
- **Username**: codeprojects
- **Password**: password
- **Access**: Full system control

### Demo Voters (if demo data initialized)
All have password: `voter123`

- VTR000001: Alice Johnson
- VTR000002: Bob Williams
- VTR000003: Charlie Davis
- VTR000004: Diana Miller
- VTR000005: Eve Moore
- VTR000006: Frank Taylor
- VTR000007: Grace Anderson
- VTR000008: Henry Thomas
- VTR000009: Iris Jackson
- VTR000010: Jack Martin

*First 5 voters have already voted (demo data)*

---

## ❓ FAQ

**Q: Can I deploy this to a website?**
A: Yes! It works on any web server or GitHub Pages. No backend needed.

**Q: How many voters can this support?**
A: Limited by browser localStorage (typically ~5-10MB). Suitable for 100s of voters, not 1000s.

**Q: Is this secure for real elections?**
A: No. This is a demo/educational project. Use proper backend systems for real elections.

**Q: Can multiple users access simultaneously?**
A: Each user's data is stored in their own browser. No real-time sync between users.

**Q: What happens if I clear my browser?**
A: All data will be lost. Consider exporting data regularly.

**Q: Can I customize the look?**
A: Yes! Edit CSS files in `dist/css/` and `dist/css/skins/`

**Q: How do I add my logo?**
A: Replace `images/profile.jpg` with your image.

**Q: Can voters change their vote?**
A: No. Once submitted, votes are final (by design).

---

## 🛠️ Troubleshooting

**Problem: "Cannot find voter ID"**
- Make sure you're using the correct Voter ID
- Check that voter was created in admin panel
- Voter IDs are case-sensitive

**Problem: "You have already voted"**
- This is correct if you voted already
- Each voter can only vote once
- Admin can reset votes if needed

**Problem: Charts not showing**
- Make sure Chart.js is loaded
- Check browser console for errors
- Refresh the page

**Problem: Data disappeared**
- Check if browser localStorage was cleared
- Some browsers clear data in incognito/private mode
- Export data regularly for backup

**Problem: Can't login as admin**
- Username: `codeprojects` (all lowercase)
- Password: `password` (all lowercase)
- Check for extra spaces

---

## 📱 Mobile Access

The system works on mobile devices:
- Use Chrome, Safari, or Firefox
- Portrait orientation recommended for voting
- Landscape for viewing results

---

## 🎯 Best Practices

1. **Test First**: Use demo data to familiarize yourself
2. **Plan Positions**: Add positions before candidates
3. **Set Priorities**: Lower numbers appear first
4. **Create Voters**: Give each voter unique ID and password
5. **Backup Data**: Export data before making major changes
6. **Monitor Results**: Check dashboard regularly during voting

---

## 📞 Getting Help

- **Documentation**: Read README.md
- **Deployment**: Check DEPLOYMENT.md
- **Console Errors**: Open browser console (F12) for details
- **GitHub Issues**: Report bugs on repository

---

## ✨ Tips & Tricks

**Tip 1**: Bookmark the admin panel for quick access

**Tip 2**: Open setup page on first visit for guided experience

**Tip 3**: Use demo data to test before real voting

**Tip 4**: Print voter credentials before distributing

**Tip 5**: Reset votes for testing, but not during live election!

---

## 🎉 You're All Set!

The system is ready to use. Start with the setup page or jump right into the admin panel!

**Happy Voting! 🗳️**
