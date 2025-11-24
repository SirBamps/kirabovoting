// Demo Data Initializer
// Run this script to populate the system with sample data

function initializeDemoData() {
    // Check if already initialized
    if (localStorage.getItem('demo_data_initialized')) {
        console.log('Demo data already initialized');
        return false;
    }
    
    console.log('Initializing demo data...');
    
    // Add positions
    const positions = [
        { description: 'President', max_vote: 1, priority: 1 },
        { description: 'Vice President', max_vote: 1, priority: 2 },
        { description: 'Secretary', max_vote: 1, priority: 3 },
        { description: 'Treasurer', max_vote: 1, priority: 4 },
        { description: 'Board Member', max_vote: 3, priority: 5 }
    ];
    
    positions.forEach(pos => storage.addPosition(pos));
    console.log('✓ Positions added');
    
    // Add candidates
    const allPositions = storage.getPositions();
    
    const candidates = [
        // President
        { position_id: allPositions[0].id, firstname: 'John', lastname: 'Smith', platform: 'Unity and Progress for all' },
        { position_id: allPositions[0].id, firstname: 'Maria', lastname: 'Garcia', platform: 'Transparency and Accountability' },
        
        // Vice President
        { position_id: allPositions[1].id, firstname: 'Robert', lastname: 'Johnson', platform: 'Innovation and Growth' },
        { position_id: allPositions[1].id, firstname: 'Lisa', lastname: 'Anderson', platform: 'Community Engagement' },
        
        // Secretary
        { position_id: allPositions[2].id, firstname: 'David', lastname: 'Wilson', platform: 'Efficient Communication' },
        { position_id: allPositions[2].id, firstname: 'Sarah', lastname: 'Martinez', platform: 'Record Keeping Excellence' },
        
        // Treasurer
        { position_id: allPositions[3].id, firstname: 'Michael', lastname: 'Brown', platform: 'Financial Stability' },
        { position_id: allPositions[3].id, firstname: 'Jennifer', lastname: 'Taylor', platform: 'Budget Transparency' },
        
        // Board Members
        { position_id: allPositions[4].id, firstname: 'James', lastname: 'Lee', platform: 'Strategic Planning' },
        { position_id: allPositions[4].id, firstname: 'Patricia', lastname: 'White', platform: 'Stakeholder Relations' },
        { position_id: allPositions[4].id, firstname: 'William', lastname: 'Harris', platform: 'Policy Development' },
        { position_id: allPositions[4].id, firstname: 'Linda', lastname: 'Clark', platform: 'Community Outreach' },
        { position_id: allPositions[4].id, firstname: 'Richard', lastname: 'Lewis', platform: 'Organizational Growth' }
    ];
    
    candidates.forEach(cand => storage.addCandidate(cand));
    console.log('✓ Candidates added');
    
    // Add voters
    const voters = [
        { firstname: 'Alice', lastname: 'Johnson', password: 'voter123' },
        { firstname: 'Bob', lastname: 'Williams', password: 'voter123' },
        { firstname: 'Charlie', lastname: 'Davis', password: 'voter123' },
        { firstname: 'Diana', lastname: 'Miller', password: 'voter123' },
        { firstname: 'Eve', lastname: 'Moore', password: 'voter123' },
        { firstname: 'Frank', lastname: 'Taylor', password: 'voter123' },
        { firstname: 'Grace', lastname: 'Anderson', password: 'voter123' },
        { firstname: 'Henry', lastname: 'Thomas', password: 'voter123' },
        { firstname: 'Iris', lastname: 'Jackson', password: 'voter123' },
        { firstname: 'Jack', lastname: 'Martin', password: 'voter123' }
    ];
    
    voters.forEach((voter, index) => {
        voter.voters_id = 'VTR' + String(index + 1).padStart(6, '0');
        voter.voted = false;
        storage.addVoter(voter);
    });
    console.log('✓ Voters added');
    
    // Add sample votes for demonstration
    const allVoters = storage.getVoters();
    const allCandidates = storage.getCandidates();
    
    // Have first 5 voters cast votes
    for (let i = 0; i < 5; i++) {
        const voter = allVoters[i];
        
        // Vote for president (random)
        const presidentCandidates = allCandidates.filter(c => c.position_id === allPositions[0].id);
        const presVote = {
            voters_id: voter.voters_id,
            candidate_id: presidentCandidates[Math.floor(Math.random() * presidentCandidates.length)].id
        };
        storage.addVote(presVote);
        
        // Vote for vice president
        const vpCandidates = allCandidates.filter(c => c.position_id === allPositions[1].id);
        const vpVote = {
            voters_id: voter.voters_id,
            candidate_id: vpCandidates[Math.floor(Math.random() * vpCandidates.length)].id
        };
        storage.addVote(vpVote);
        
        // Vote for secretary
        const secCandidates = allCandidates.filter(c => c.position_id === allPositions[2].id);
        const secVote = {
            voters_id: voter.voters_id,
            candidate_id: secCandidates[Math.floor(Math.random() * secCandidates.length)].id
        };
        storage.addVote(secVote);
        
        // Vote for treasurer
        const treasCandidates = allCandidates.filter(c => c.position_id === allPositions[3].id);
        const treasVote = {
            voters_id: voter.voters_id,
            candidate_id: treasCandidates[Math.floor(Math.random() * treasCandidates.length)].id
        };
        storage.addVote(treasVote);
        
        // Vote for board members (3 votes)
        const boardCandidates = allCandidates.filter(c => c.position_id === allPositions[4].id);
        const shuffled = boardCandidates.sort(() => 0.5 - Math.random());
        for (let j = 0; j < 3; j++) {
            const boardVote = {
                voters_id: voter.voters_id,
                candidate_id: shuffled[j].id
            };
            storage.addVote(boardVote);
        }
        
        // Mark voter as voted
        storage.updateVoter(voter.id, { voted: true });
    }
    console.log('✓ Sample votes added');
    
    localStorage.setItem('demo_data_initialized', 'true');
    console.log('✅ Demo data initialization complete!');
    console.log('\nDemo Voter Credentials (password for all: voter123):');
    allVoters.forEach(v => {
        console.log(`- ${v.voters_id}: ${v.firstname} ${v.lastname}${v.voted ? ' (already voted)' : ''}`);
    });
    
    return true;
}

// Auto-run if on home or admin page
if (typeof storage !== 'undefined') {
    // Check if we should initialize
    if (confirm('Would you like to initialize the system with demo data?\n\nThis will add:\n- 5 Positions\n- 13 Candidates\n- 10 Voters\n- 5 Sample votes\n\nClick OK to proceed or Cancel to skip.')) {
        if (initializeDemoData()) {
            alert('Demo data initialized successfully!\n\nYou can now:\n1. Login as admin (username: codeprojects, password: password)\n2. Login as voter (any VTR ID from VTR000001 to VTR000010, password: voter123)\n\nCheck console for full list of voters.');
            location.reload();
        }
    }
}
