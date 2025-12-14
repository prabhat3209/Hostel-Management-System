// ========================================
// Hostel Management System - Authentication
// ========================================

class AuthManager {
    constructor() {
        this.currentUser = this.getCurrentUser();
    }

    // Login
    login(email, password) {
        const user = dataStore.getUserByEmail(email);

        if (!user) {
            return { success: false, message: 'User not found' };
        }

        if (user.password !== password) {
            return { success: false, message: 'Invalid password' };
        }

        // Store session
        const session = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            studentId: user.studentId || null
        };

        localStorage.setItem('hms_session', JSON.stringify(session));
        this.currentUser = session;

        return { success: true, user: session };
    }

    // Register
    register(userData) {
        const existingUser = dataStore.getUserByEmail(userData.email);

        if (existingUser) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = dataStore.addUser(userData);

        return { success: true, user: newUser };
    }

    // Logout
    logout() {
        localStorage.removeItem('hms_session');
        this.currentUser = null;
        window.location.href = '#/login';
    }

    // Get current user
    getCurrentUser() {
        const session = localStorage.getItem('hms_session');
        return session ? JSON.parse(session) : null;
    }

    // Check if authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Check role
    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    // Check if user has any of the roles
    hasAnyRole(roles) {
        return this.currentUser && roles.includes(this.currentUser.role);
    }
}

// Export singleton
const authManager = new AuthManager();
