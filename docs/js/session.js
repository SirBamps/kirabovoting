// Session Management
class SessionManager {
    constructor() {
        this.sessionKey = 'votesystem_session';
    }

    // Admin session
    setAdminSession(admin) {
        const session = {
            type: 'admin',
            user: admin,
            timestamp: new Date().getTime()
        };
        sessionStorage.setItem(this.sessionKey, JSON.stringify(session));
    }

    // Voter session
    setVoterSession(voter) {
        const session = {
            type: 'voter',
            user: voter,
            timestamp: new Date().getTime()
        };
        sessionStorage.setItem(this.sessionKey, JSON.stringify(session));
    }

    // Get current session
    getSession() {
        const session = sessionStorage.getItem(this.sessionKey);
        return session ? JSON.parse(session) : null;
    }

    // Check if logged in
    isLoggedIn() {
        return this.getSession() !== null;
    }

    // Check if admin
    isAdmin() {
        const session = this.getSession();
        return session && session.type === 'admin';
    }

    // Check if voter
    isVoter() {
        const session = this.getSession();
        return session && session.type === 'voter';
    }

    // Get current user
    getCurrentUser() {
        const session = this.getSession();
        return session ? session.user : null;
    }

    // Logout
    logout() {
        sessionStorage.removeItem(this.sessionKey);
    }

    // Require admin access (redirect if not admin)
    requireAdmin() {
        if (!this.isAdmin()) {
            window.location.href = '../admin/index.html';
            return false;
        }
        return true;
    }

    // Require voter access (redirect if not voter)
    requireVoter() {
        if (!this.isVoter()) {
            window.location.href = '../index.html';
            return false;
        }
        return true;
    }
}

// Create global session manager instance
const session = new SessionManager();
