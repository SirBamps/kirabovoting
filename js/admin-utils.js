// Common admin utilities

// Show success message
function showSuccess(message) {
    const alertHtml = `
        <div class='alert alert-success alert-dismissible'>
            <button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;</button>
            <h4><i class='icon fa fa-check'></i> Success!</h4>
            ${message}
        </div>
    `;
    const container = document.getElementById('alertContainer');
    if (container) {
        container.innerHTML = alertHtml;
        setTimeout(() => container.innerHTML = '', 5000);
    }
}

// Show error message
function showError(message) {
    const alertHtml = `
        <div class='alert alert-danger alert-dismissible'>
            <button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;</button>
            <h4><i class='icon fa fa-warning'></i> Error!</h4>
            ${message}
        </div>
    `;
    const container = document.getElementById('alertContainer');
    if (container) {
        container.innerHTML = alertHtml;
        setTimeout(() => container.innerHTML = '', 5000);
    }
}

// Get sidebar menu HTML
function getSidebarHTML(activePage) {
    return `
        <section class="sidebar">
            <div class="user-panel">
                <div class="pull-left image">
                    <img src="../images/profile.jpg" class="img-circle" alt="User Image">
                </div>
                <div class="pull-left info">
                    <p id="sidebar-admin-name"></p>
                    <a><i class="fa fa-circle text-success"></i> Online</a>
                </div>
            </div>
            <ul class="sidebar-menu" data-widget="tree">
                <li class="header">REPORTS</li>
                <li class="${activePage === 'home' ? 'active' : ''}"><a href="home.html"><i class="fa fa-dashboard"></i> <span>Dashboard</span></a></li>
                <li class="${activePage === 'votes' ? 'active' : ''}"><a href="votes.html"><span class="glyphicon glyphicon-lock"></span> <span>Votes</span></a></li>
                <li class="header">MANAGE</li>
                <li class="${activePage === 'voters' ? 'active' : ''}"><a href="voters.html"><i class="fa fa-users"></i> <span>Voters</span></a></li>
                <li class="${activePage === 'positions' ? 'active' : ''}"><a href="positions.html"><i class="fa fa-tasks"></i> <span>Positions</span></a></li>
                <li class="${activePage === 'candidates' ? 'active' : ''}"><a href="candidates.html"><i class="fa fa-black-tie"></i> <span>Candidates</span></a></li>
            </ul>
        </section>
    `;
}

// Get navbar HTML
function getNavbarHTML() {
    return `
        <a href="home.html" class="logo">
            <span class="logo-mini"><b>V</b>S</span>
            <span class="logo-lg"><b>Voting System</b></span>
        </a>
        <nav class="navbar navbar-static-top">
            <a href="#" class="sidebar-toggle" data-toggle="push-menu" role="button">
                <span class="sr-only">Toggle navigation</span>
            </a>
            <div class="navbar-custom-menu">
                <ul class="nav navbar-nav">
                    <li class="dropdown user user-menu">
                        <a href="#" class="dropdown-toggle" data-toggle="dropdown">
                            <img src="../images/profile.jpg" class="user-image" alt="User Image">
                            <span class="hidden-xs" id="admin-name"></span>
                        </a>
                        <ul class="dropdown-menu">
                            <li class="user-header">
                                <img src="../images/profile.jpg" class="img-circle" alt="User Image">
                                <p id="admin-fullname"></p>
                            </li>
                            <li class="user-footer">
                                <div class="pull-right">
                                    <a href="#" onclick="logout()" class="btn btn-default btn-flat">Sign out</a>
                                </div>
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </nav>
    `;
}

// Initialize admin info
function initializeAdminInfo() {
    if (!session.requireAdmin()) return;
    
    const admin = session.getCurrentUser();
    const adminName = admin.firstname + ' ' + admin.lastname;
    
    const elements = ['admin-name', 'admin-fullname', 'sidebar-admin-name'];
    elements.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = adminName;
    });
}

// Logout function
function logout() {
    session.logout();
    window.location.href = 'index.html';
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

// Generate unique voter ID
function generateVoterID() {
    const voters = storage.getVoters();
    let maxId = 0;
    voters.forEach(voter => {
        const match = voter.voters_id.match(/\d+/);
        if (match) {
            const num = parseInt(match[0]);
            if (num > maxId) maxId = num;
        }
    });
    return 'VTR' + String(maxId + 1).padStart(6, '0');
}
