// Central Storage Manager for Voting System
// Handles all localStorage operations

class VotingStorage {
    constructor() {
        this.initializeStorage();
    }

    // Initialize storage with demo data if empty
    initializeStorage() {
        if (!localStorage.getItem('votesystem_initialized')) {
            this.setupDemoData();
            localStorage.setItem('votesystem_initialized', 'true');
        }
    }

    // Setup initial demo data
    setupDemoData() {
        // Admin account (password: "password")
        const admin = {
            id: 1,
            username: 'codeprojects',
            password: 'password', // Plain text for demo
            firstname: 'Seeta',
            lastname: 'Traders',
            photo: 'avatar.png',
            created_on: new Date().toISOString()
        };
        localStorage.setItem('admin', JSON.stringify(admin));

        // Initialize empty arrays for other data
        localStorage.setItem('positions', JSON.stringify([]));
        localStorage.setItem('candidates', JSON.stringify([]));
        localStorage.setItem('voters', JSON.stringify([]));
        localStorage.setItem('votes', JSON.stringify([]));
        
        // System configuration
        const config = {
            title: 'Seeta Market Traders Voting System',
            election_year: new Date().getFullYear()
        };
        localStorage.setItem('config', JSON.stringify(config));
    }

    // Admin operations
    getAdmin() {
        return JSON.parse(localStorage.getItem('admin'));
    }

    updateAdmin(adminData) {
        localStorage.setItem('admin', JSON.stringify(adminData));
    }

    verifyAdmin(username, password) {
        const admin = this.getAdmin();
        return admin && admin.username === username && admin.password === password;
    }

    // Position operations
    getPositions() {
        return JSON.parse(localStorage.getItem('positions')) || [];
    }

    addPosition(position) {
        const positions = this.getPositions();
        position.id = this.generateId(positions);
        positions.push(position);
        localStorage.setItem('positions', JSON.stringify(positions));
        return position;
    }

    updatePosition(id, updatedData) {
        const positions = this.getPositions();
        const index = positions.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            positions[index] = { ...positions[index], ...updatedData };
            localStorage.setItem('positions', JSON.stringify(positions));
            return true;
        }
        return false;
    }

    deletePosition(id) {
        let positions = this.getPositions();
        positions = positions.filter(p => p.id !== parseInt(id));
        localStorage.setItem('positions', JSON.stringify(positions));
        
        // Also delete candidates for this position
        this.deleteCandidatesByPosition(id);
    }

    getPositionById(id) {
        const positions = this.getPositions();
        return positions.find(p => p.id === parseInt(id));
    }

    // Candidate operations
    getCandidates() {
        return JSON.parse(localStorage.getItem('candidates')) || [];
    }

    addCandidate(candidate) {
        const candidates = this.getCandidates();
        candidate.id = this.generateId(candidates);
        candidates.push(candidate);
        localStorage.setItem('candidates', JSON.stringify(candidates));
        return candidate;
    }

    updateCandidate(id, updatedData) {
        const candidates = this.getCandidates();
        const index = candidates.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            candidates[index] = { ...candidates[index], ...updatedData };
            localStorage.setItem('candidates', JSON.stringify(candidates));
            return true;
        }
        return false;
    }

    deleteCandidate(id) {
        let candidates = this.getCandidates();
        candidates = candidates.filter(c => c.id !== parseInt(id));
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }

    deleteCandidatesByPosition(positionId) {
        let candidates = this.getCandidates();
        candidates = candidates.filter(c => c.position_id !== parseInt(positionId));
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }

    getCandidateById(id) {
        const candidates = this.getCandidates();
        return candidates.find(c => c.id === parseInt(id));
    }

    getCandidatesByPosition(positionId) {
        const candidates = this.getCandidates();
        return candidates.filter(c => c.position_id === parseInt(positionId));
    }

    // Voter operations
    getVoters() {
        return JSON.parse(localStorage.getItem('voters')) || [];
    }

    addVoter(voter) {
        const voters = this.getVoters();
        voter.id = this.generateId(voters);
        voters.push(voter);
        localStorage.setItem('voters', JSON.stringify(voters));
        return voter;
    }

    updateVoter(id, updatedData) {
        const voters = this.getVoters();
        const index = voters.findIndex(v => v.id === parseInt(id));
        if (index !== -1) {
            voters[index] = { ...voters[index], ...updatedData };
            localStorage.setItem('voters', JSON.stringify(voters));
            return true;
        }
        return false;
    }

    deleteVoter(id) {
        let voters = this.getVoters();
        voters = voters.filter(v => v.id !== parseInt(id));
        localStorage.setItem('voters', JSON.stringify(voters));
    }

    getVoterById(id) {
        const voters = this.getVoters();
        return voters.find(v => v.id === parseInt(id));
    }

    getVoterByVoterId(voterId) {
        const voters = this.getVoters();
        return voters.find(v => v.voters_id === voterId);
    }

    verifyVoter(voterId, password) {
        const voter = this.getVoterByVoterId(voterId);
        return voter && voter.password === password;
    }

    // Vote operations
    getVotes() {
        return JSON.parse(localStorage.getItem('votes')) || [];
    }

    addVote(vote) {
        const votes = this.getVotes();
        vote.id = this.generateId(votes);
        votes.push(vote);
        localStorage.setItem('votes', JSON.stringify(votes));
        return vote;
    }

    hasVoted(voterId) {
        const votes = this.getVotes();
        return votes.some(v => v.voters_id === voterId);
    }

    getVotesByCandidate(candidateId) {
        const votes = this.getVotes();
        return votes.filter(v => v.candidate_id === parseInt(candidateId));
    }

    resetVotes() {
        localStorage.setItem('votes', JSON.stringify([]));
        // Reset voter status
        const voters = this.getVoters();
        voters.forEach(voter => voter.voted = false);
        localStorage.setItem('voters', JSON.stringify(voters));
    }

    // Config operations
    getConfig() {
        return JSON.parse(localStorage.getItem('config')) || {};
    }

    updateConfig(configData) {
        localStorage.setItem('config', JSON.stringify(configData));
    }

    // Utility functions
    generateId(array) {
        if (array.length === 0) return 1;
        const maxId = Math.max(...array.map(item => item.id || 0));
        return maxId + 1;
    }

    // Clear all data (for testing/reset)
    clearAllData() {
        localStorage.removeItem('votesystem_initialized');
        localStorage.removeItem('admin');
        localStorage.removeItem('positions');
        localStorage.removeItem('candidates');
        localStorage.removeItem('voters');
        localStorage.removeItem('votes');
        localStorage.removeItem('config');
        this.initializeStorage();
    }

    // Export data as JSON (for backup)
    exportData() {
        return {
            admin: this.getAdmin(),
            positions: this.getPositions(),
            candidates: this.getCandidates(),
            voters: this.getVoters(),
            votes: this.getVotes(),
            config: this.getConfig()
        };
    }

    // Import data from JSON (for restore)
    importData(data) {
        if (data.admin) localStorage.setItem('admin', JSON.stringify(data.admin));
        if (data.positions) localStorage.setItem('positions', JSON.stringify(data.positions));
        if (data.candidates) localStorage.setItem('candidates', JSON.stringify(data.candidates));
        if (data.voters) localStorage.setItem('voters', JSON.stringify(data.voters));
        if (data.votes) localStorage.setItem('votes', JSON.stringify(data.votes));
        if (data.config) localStorage.setItem('config', JSON.stringify(data.config));
    }
}

// Create global instance
const storage = new VotingStorage();
