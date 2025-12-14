// ========================================
// Hostel Management System - Main App
// ========================================

class App {
  constructor() {
    this.currentPage = '';
    this.init();
  }

  init() {
    // Set up hash routing
    window.addEventListener('hashchange', () => this.router());
    window.addEventListener('load', () => this.router());
  }

  router() {
    const hash = window.location.hash.slice(1) || '/login';
    const route = hash.split('/')[1] || 'login';

    // Check authentication for protected routes
    if (route !== 'login' && route !== 'register') {
      if (!authManager.isAuthenticated()) {
        window.location.hash = '#/login';
        return;
      }
    } else {
      // If already logged in, redirect to dashboard
      if (authManager.isAuthenticated()) {
        window.location.hash = '#/dashboard';
        return;
      }
    }

    this.currentPage = route;
    this.render();
  }

  render() {
    const appContainer = document.getElementById('app');

    switch (this.currentPage) {
      case 'login':
        appContainer.innerHTML = this.getLoginPage();
        this.attachLoginHandlers();
        break;
      case 'register':
        appContainer.innerHTML = this.getRegisterPage();
        this.attachRegisterHandlers();
        break;
      case 'dashboard':
        appContainer.innerHTML = this.getAppLayout();
        this.loadDashboard();
        this.attachNavHandlers();
        break;
      case 'students':
        appContainer.innerHTML = this.getAppLayout();
        this.loadStudents();
        this.attachNavHandlers();
        break;
      case 'rooms':
        appContainer.innerHTML = this.getAppLayout();
        this.loadRooms();
        this.attachNavHandlers();
        break;
      case 'fees':
        appContainer.innerHTML = this.getAppLayout();
        this.loadFees();
        this.attachNavHandlers();
        break;
      case 'complaints':
        appContainer.innerHTML = this.getAppLayout();
        this.loadComplaints();
        this.attachNavHandlers();
        break;
      case 'visitors':
        appContainer.innerHTML = this.getAppLayout();
        this.loadVisitors();
        this.attachNavHandlers();
        break;
      default:
        appContainer.innerHTML = '<h1>404 - Page Not Found</h1>';
    }
  }

  getLoginPage() {
    return `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">🏢</div>
            <h2 class="auth-title">Hostel Management System</h2>
            <p class="auth-subtitle">Sign in to access your account</p>
          </div>
          
          <form id="loginForm">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-control" id="loginEmail" placeholder="Enter your email" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-control" id="loginPassword" placeholder="Enter your password" required>
            </div>
            
            <div id="loginError" class="text-danger hidden"></div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
              Sign In
            </button>
          </form>
          
          <p class="text-center mt-3">
            <small class="text-muted">Demo credentials:</small><br>
            <small class="text-muted">Admin: admin@hostel.com / admin123</small><br>
            <small class="text-muted">Student: raj.kumar@example.com / student123</small>
          </p>
        </div>
      </div>
    `;
  }

  getRegisterPage() {
    return `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">🏢</div>
            <h2 class="auth-title">Create Account</h2>
            <p class="auth-subtitle">Register for a new account</p>
          </div>
          
          <form id="registerForm">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" id="regName" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-control" id="regEmail" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-control" id="regPassword" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Role</label>
              <select class="form-control" id="regRole" required>
                <option value="student">Student</option>
                <option value="warden">Warden</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            
            <div id="registerError" class="text-danger hidden"></div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
              Register
            </button>
          </form>
          
          <p class="text-center mt-3">
            <a href="#/login" class="text-primary">Already have an account? Sign in</a>
          </p>
        </div>
      </div>
    `;
  }

  getAppLayout() {
    const user = authManager.getCurrentUser();

    return `
      <div class="app-container">
        <aside class="sidebar">
          <div class="sidebar-header">
            <div class="logo">
              <span class="logo-icon">🏢</span>
              <span>HMS</span>
            </div>
          </div>
          
          <nav>
            <ul class="nav-menu">
              <li class="nav-item">
                <a href="#/dashboard" class="nav-link ${this.currentPage === 'dashboard' ? 'active' : ''}">
                  <span class="nav-icon">📊</span>
                  <span>Dashboard</span>
                </a>
              </li>
              ${user.role === 'admin' || user.role === 'warden' ? `
              <li class="nav-item">
                <a href="#/students" class="nav-link ${this.currentPage === 'students' ? 'active' : ''}">
                  <span class="nav-icon">👥</span>
                  <span>Students</span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#/rooms" class="nav-link ${this.currentPage === 'rooms' ? 'active' : ''}">
                  <span class="nav-icon">🏠</span>
                  <span>Rooms</span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#/fees" class="nav-link ${this.currentPage === 'fees' ? 'active' : ''}">
                  <span class="nav-icon">💰</span>
                  <span>Fees & Payments</span>
                </a>
              </li>
              ` : ''}
              <li class="nav-item">
                <a href="#/complaints" class="nav-link ${this.currentPage === 'complaints' ? 'active' : ''}">
                  <span class="nav-icon">📝</span>
                  <span>Complaints</span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#/visitors" class="nav-link ${this.currentPage === 'visitors' ? 'active' : ''}">
                  <span class="nav-icon">👤</span>
                  <span>Visitor Log</span>
                </a>
              </li>
            </ul>
          </nav>
          
          <div class="sidebar-footer">
            <div class="user-profile">
              <div class="user-avatar">${user.name.charAt(0)}</div>
              <div class="user-info">
                <h4>${user.name}</h4>
                <p>${user.role}</p>
              </div>
            </div>
            <button class="btn btn-danger btn-sm" id="logoutBtn" style="width: 100%; margin-top: 1rem;">
              Logout
            </button>
          </div>
        </aside>
        
        <div class="main-content">
          <div id="mainContent"></div>
        </div>
      </div>
    `;
  }

  loadDashboard() {
    const stats = dataStore.getDashboardStats();
    const user = authManager.getCurrentUser();

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Dashboard</h1>
        </div>
        
        <div class="stat-cards">
          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon primary">👥</div>
            </div>
            <div class="stat-value">${stats.totalStudents}</div>
            <div class="stat-label">Total Students</div>
            <div class="stat-change positive">↑ Active</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon success">🛏️</div>
            </div>
            <div class="stat-value">${stats.availableBeds}</div>
            <div class="stat-label">Available Beds</div>
            <div class="stat-change">${stats.occupiedBeds} Occupied</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon warning">📝</div>
            </div>
            <div class="stat-value">${stats.pendingComplaints}</div>
            <div class="stat-label">Pending Complaints</div>
            <div class="stat-change">${stats.totalComplaints} Total</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon primary">💰</div>
            </div>
            <div class="stat-value">₹${stats.monthlyRevenue.toLocaleString()}</div>
            <div class="stat-label">Monthly Revenue</div>
            <div class="stat-change positive">↑ This Month</div>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Welcome, ${user.name}!</h3>
          </div>
          <p class="text-muted">You're logged in as <strong>${user.role}</strong>. Use the sidebar to navigate through different sections.</p>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Recent Activities</h3>
          </div>
          <ul style="list-style: none; padding: 0;">
            <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--gray-200);">
              ✅ System initialized successfully
            </li>
            <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--gray-200);">
              👥 ${stats.totalStudents} students registered
            </li>
            <li style="padding: 0.75rem 0;">
              💰 ₹${stats.monthlyRevenue.toLocaleString()} collected this month
            </li>
          </ul>
        </div>
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
  }

  loadStudents() {
    const students = dataStore.getStudents();

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Student Management</h1>
          <button class="btn btn-primary" id="addStudentBtn">
            + Add Student
          </button>
        </div>
        
        <div class="card">
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Room</th>
                  <th>Fee Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${students.map(student => `
                  <tr>
                    <td><strong>${student.name}</strong></td>
                    <td>${student.email}</td>
                    <td>${student.phone}</td>
                    <td>Block ${student.hostelBlock} - ${student.roomNumber}</td>
                    <td>
                      <span class="badge ${student.feeStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">
                        ${student.feeStatus}
                      </span>
                    </td>
                    <td class="table-actions">
                      <button class="btn btn-sm btn-secondary" onclick="app.editStudent('${student.id}')">Edit</button>
                      <button class="btn btn-sm btn-danger" onclick="app.deleteStudent('${student.id}')">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <!-- Add Student Modal -->
      <div class="modal" id="studentModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title" id="studentModalTitle">Add Student</h3>
            <button class="modal-close" id="closeStudentModal">×</button>
          </div>
          <div class="modal-body">
            <form id="studentForm">
              <input type="hidden" id="studentId">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Full Name *</label>
                  <input type="text" class="form-control" id="studentName" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Email *</label>
                  <input type="email" class="form-control" id="studentEmail" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Phone *</label>
                  <input type="tel" class="form-control" id="studentPhone" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Guardian Name *</label>
                  <input type="text" class="form-control" id="guardianName" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Guardian Phone *</label>
                  <input type="tel" class="form-control" id="guardianPhone" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Joining Date *</label>
                  <input type="date" class="form-control" id="joiningDate" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Hostel Block *</label>
                  <select class="form-control" id="hostelBlock" required>
                    <option value="">Select Block</option>
                    <option value="A">Block A</option>
                    <option value="B">Block B</option>
                    <option value="C">Block C</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Room Number *</label>
                  <input type="text" class="form-control" id="roomNumber" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Bed Number *</label>
                  <input type="text" class="form-control" id="bedNumber" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Fee Status *</label>
                  <select class="form-control" id="feeStatus" required>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cancelStudentForm">Cancel</button>
            <button class="btn btn-primary" id="saveStudent">Save Student</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
    this.attachStudentHandlers();
  }

  loadRooms() {
    const rooms = dataStore.getRooms();

    const groupedRooms = rooms.reduce((acc, room) => {
      if (!acc[room.hostelBlock]) acc[room.hostelBlock] = [];
      acc[room.hostelBlock].push(room);
      return acc;
    }, {});

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Room Management</h1>
        </div>
        
        ${Object.keys(groupedRooms).map(block => `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Hostel Block ${block}</h3>
            </div>
            <div class="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Room Number</th>
                    <th>Total Beds</th>
                    <th>Occupied</th>
                    <th>Available</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${groupedRooms[block].map(room => `
                    <tr>
                      <td><strong>${room.roomNumber}</strong></td>
                      <td>${room.totalBeds}</td>
                      <td>${room.occupiedBeds}</td>
                      <td>${room.totalBeds - room.occupiedBeds}</td>
                      <td>
                        <span class="badge ${room.available ? 'badge-success' : 'badge-danger'}">
                          ${room.available ? 'Available' : 'Full'}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
  }

  loadFees() {
    const payments = dataStore.getPayments();

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Fees & Payments</h1>
          <button class="btn btn-primary" id="addPaymentBtn">
            + Record Payment
          </button>
        </div>
        
        <div class="card">
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Receipt</th>
                  <th>Student Name</th>
                  <th>Amount</th>
                  <th>Payment Date</th>
                  <th>Method</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${payments.map(payment => `
                  <tr>
                    <td><strong>${payment.receipt}</strong></td>
                    <td>${payment.studentName}</td>
                    <td>₹${payment.amount.toLocaleString()}</td>
                    <td>${new Date(payment.paymentDate).toLocaleDateString()}</td>
                    <td>${payment.paymentMethod}</td>
                    <td>
                      <span class="badge badge-success">${payment.status}</span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
  }

  loadComplaints() {
    const complaints = dataStore.getComplaints();
    const user = authManager.getCurrentUser();
    const isAdmin = user.role === 'admin' || user.role === 'warden';

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Complaints</h1>
          <button class="btn btn-primary" id="addComplaintBtn">
            + New Complaint
          </button>
        </div>
        
        <div class="card">
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Student</th>
                  <th>Category</th>
                  <th>Subject</th>
                  <th>Priority</th>
                  <th>Status</th>
                  ${isAdmin ? '<th>Action</th>' : ''}
                </tr>
              </thead>
              <tbody>
                ${complaints.map(complaint => `
                  <tr>
                    <td>${new Date(complaint.date).toLocaleDateString()}</td>
                    <td>${complaint.studentName}</td>
                    <td>${complaint.category}</td>
                    <td><strong>${complaint.subject}</strong></td>
                    <td>
                      <span class="badge ${complaint.priority === 'High' ? 'badge-danger' : complaint.priority === 'Medium' ? 'badge-warning' : 'badge-info'}">
                        ${complaint.priority}
                      </span>
                    </td>
                    <td>
                      <span class="badge ${complaint.status === 'Resolved' ? 'badge-success' : complaint.status === 'In Progress' ? 'badge-warning' : 'badge-danger'}">
                        ${complaint.status}
                      </span>
                    </td>
                    ${isAdmin ? `
                      <td>
                        <select class="form-control form-control-sm" onchange="app.updateComplaintStatus('${complaint.id}', this.value)">
                          <option value="Pending" ${complaint.status === 'Pending' ? 'selected' : ''}>Pending</option>
                          <option value="In Progress" ${complaint.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                          <option value="Resolved" ${complaint.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
                        </select>
                      </td>
                    ` : ''}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <!-- Complaint Modal -->
      <div class="modal" id="complaintModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">Submit Complaint</h3>
            <button class="modal-close" id="closeComplaintModal">×</button>
          </div>
          <div class="modal-body">
            <form id="complaintForm">
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select class="form-control" id="complaintCategory" required>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Food">Food</option>
                  <option value="Cleanliness">Cleanliness</option>
                  <option value="Security">Security</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">Subject *</label>
                <input type="text" class="form-control" id="complaintSubject" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea class="form-control" id="complaintDescription" rows="4" required></textarea>
              </div>
              
              <div class="form-group">
                <label class="form-label">Priority *</label>
                <select class="form-control" id="complaintPriority" required>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cancelComplaintForm">Cancel</button>
            <button class="btn btn-primary" id="saveComplaint">Submit Complaint</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
    this.attachComplaintHandlers();
  }

  loadVisitors() {
    const visitors = dataStore.getVisitors();

    const content = `
      <div class="content-wrapper">
        <div class="topbar">
          <h1 class="page-title">Visitor Log</h1>
          <button class="btn btn-primary" id="addVisitorBtn">
            + Add Visitor
          </button>
        </div>
        
        <div class="card">
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Visitor Name</th>
                  <th>Student Visited</th>
                  <th>Relationship</th>
                  <th>Phone</th>
                  <th>Purpose</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                </tr>
              </thead>
              <tbody>
                ${visitors.map(visitor => `
                  <tr>
                    <td>${new Date(visitor.date).toLocaleDateString()}</td>
                    <td><strong>${visitor.visitorName}</strong></td>
                    <td>${visitor.studentName}</td>
                    <td>${visitor.relationship}</td>
                    <td>${visitor.phone}</td>
                    <td>${visitor.purpose}</td>
                    <td>${visitor.checkIn}</td>
                    <td>${visitor.checkOut || 'Not checked out'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <!-- Visitor Modal -->
      <div class="modal" id="visitorModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">Add Visitor</h3>
            <button class="modal-close" id="closeVisitorModal">×</button>
          </div>
          <div class="modal-body">
            <form id="visitorForm">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Student *</label>
                  <select class="form-control" id="visitorStudentId" required>
                    ${dataStore.getStudents().map(s => `
                      <option value="${s.id}">${s.name}</option>
                    `).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Visitor Name *</label>
                  <input type="text" class="form-control" id="visitorName" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Relationship *</label>
                  <input type="text" class="form-control" id="visitorRelationship" placeholder="e.g., Father, Mother, Friend" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Phone *</label>
                  <input type="tel" class="form-control" id="visitorPhone" required>
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Purpose *</label>
                <input type="text" class="form-control" id="visitorPurpose" required>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Check-in Time *</label>
                  <input type="datetime-local" class="form-control" id="visitorCheckIn" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Check-out Time</label>
                  <input type="datetime-local" class="form-control" id="visitorCheckOut">
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cancelVisitorForm">Cancel</button>
            <button class="btn btn-primary" id="saveVisitor">Save Visitor</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mainContent').innerHTML = content;
    this.attachVisitorHandlers();
  }

  // Event Handlers
  attachLoginHandlers() {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      const result = authManager.login(email, password);

      if (result.success) {
        window.location.hash = '#/dashboard';
      } else {
        const errorEl = document.getElementById('loginError');
        errorEl.textContent = result.message;
        errorEl.classList.remove('hidden');
      }
    });
  }

  attachRegisterHandlers() {
    document.getElementById('registerForm').addEventListener('submit', (e) => {
      e.preventDefault();

      const userData = {
        name: document.getElementById('regName').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        role: document.getElementById('regRole').value
      };

      const result = authManager.register(userData);

      if (result.success) {
        alert('Registration successful! Please login.');
        window.location.hash = '#/login';
      } else {
        const errorEl = document.getElementById('registerError');
        errorEl.textContent = result.message;
        errorEl.classList.remove('hidden');
      }
    });
  }

  attachNavHandlers() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => authManager.logout());
    }
  }

  attachStudentHandlers() {
    const addBtn = document.getElementById('addStudentBtn');
    const modal = document.getElementById('studentModal');
    const closeBtn = document.getElementById('closeStudentModal');
    const cancelBtn = document.getElementById('cancelStudentForm');
    const saveBtn = document.getElementById('saveStudent');

    addBtn.addEventListener('click', () => {
      document.getElementById('studentModalTitle').textContent = 'Add Student';
      document.getElementById('studentForm').reset();
      document.getElementById('studentId').value = '';
      modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modal.classList.remove('active'));

    saveBtn.addEventListener('click', () => {
      const id = document.getElementById('studentId').value;

      // Get student name first for use in photo generation
      const studentName = document.getElementById('studentName').value;
      const studentInitial = studentName ? studentName.charAt(0).toUpperCase() : 'S';

      const studentData = {
        name: studentName,
        email: document.getElementById('studentEmail').value,
        phone: document.getElementById('studentPhone').value,
        guardianName: document.getElementById('guardianName').value,
        guardianPhone: document.getElementById('guardianPhone').value,
        joiningDate: document.getElementById('joiningDate').value,
        hostelBlock: document.getElementById('hostelBlock').value,
        roomNumber: document.getElementById('roomNumber').value,
        bedNumber: document.getElementById('bedNumber').value,
        feeStatus: document.getElementById('feeStatus').value,
        photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%232563eb" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="white"%3E' + studentInitial + '%3C/text%3E%3C/svg%3E'
      };

      if (id) {
        dataStore.updateStudent(id, studentData);
      } else {
        dataStore.addStudent(studentData);
      }

      modal.classList.remove('active');
      this.loadStudents();
    });
  }

  editStudent(id) {
    const student = dataStore.getStudentById(id);
    const modal = document.getElementById('studentModal');

    document.getElementById('studentModalTitle').textContent = 'Edit Student';
    document.getElementById('studentId').value = student.id;
    document.getElementById('studentName').value = student.name;
    document.getElementById('studentEmail').value = student.email;
    document.getElementById('studentPhone').value = student.phone;
    document.getElementById('guardianName').value = student.guardianName;
    document.getElementById('guardianPhone').value = student.guardianPhone;
    document.getElementById('joiningDate').value = student.joiningDate;
    document.getElementById('hostelBlock').value = student.hostelBlock;
    document.getElementById('roomNumber').value = student.roomNumber;
    document.getElementById('bedNumber').value = student.bedNumber;
    document.getElementById('feeStatus').value = student.feeStatus;

    modal.classList.add('active');
  }

  deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
      dataStore.deleteStudent(id);
      this.loadStudents();
    }
  }

  attachComplaintHandlers() {
    const addBtn = document.getElementById('addComplaintBtn');
    const modal = document.getElementById('complaintModal');
    const closeBtn = document.getElementById('closeComplaintModal');
    const cancelBtn = document.getElementById('cancelComplaintForm');
    const saveBtn = document.getElementById('saveComplaint');

    addBtn.addEventListener('click', () => {
      document.getElementById('complaintForm').reset();
      modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modal.classList.remove('active'));

    saveBtn.addEventListener('click', () => {
      const user = authManager.getCurrentUser();
      const complaintData = {
        studentId: user.studentId || '1',
        studentName: user.name,
        category: document.getElementById('complaintCategory').value,
        subject: document.getElementById('complaintSubject').value,
        description: document.getElementById('complaintDescription').value,
        priority: document.getElementById('complaintPriority').value
      };

      dataStore.addComplaint(complaintData);
      modal.classList.remove('active');
      this.loadComplaints();
    });
  }

  updateComplaintStatus(id, status) {
    dataStore.updateComplaint(id, { status });
    this.loadComplaints();
  }

  attachVisitorHandlers() {
    const addBtn = document.getElementById('addVisitorBtn');
    const modal = document.getElementById('visitorModal');
    const closeBtn = document.getElementById('closeVisitorModal');
    const cancelBtn = document.getElementById('cancelVisitorForm');
    const saveBtn = document.getElementById('saveVisitor');

    addBtn.addEventListener('click', () => {
      document.getElementById('visitorForm').reset();
      modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modal.classList.remove('active'));

    saveBtn.addEventListener('click', () => {
      const studentId = document.getElementById('visitorStudentId').value;
      const student = dataStore.getStudentById(studentId);

      const visitorData = {
        studentId,
        studentName: student.name,
        visitorName: document.getElementById('visitorName').value,
        relationship: document.getElementById('visitorRelationship').value,
        phone: document.getElementById('visitorPhone').value,
        purpose: document.getElementById('visitorPurpose').value,
        checkIn: document.getElementById('visitorCheckIn').value,
        checkOut: document.getElementById('visitorCheckOut').value
      };

      dataStore.addVisitor(visitorData);
      modal.classList.remove('active');
      this.loadVisitors();
    });
  }
}

// Initialize app
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new App();
});
