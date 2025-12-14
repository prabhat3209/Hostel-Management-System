// ========================================
// Hostel Management System - Data Layer
// ========================================

// Initial seed data
const initialData = {
    students: [
        {
            id: '1',
            name: 'Raj Kumar',
            email: 'raj.kumar@example.com',
            phone: '9876543210',
            guardianName: 'Mr. Kumar',
            guardianPhone: '9876543211',
            hostelBlock: 'A',
            roomNumber: '101',
            bedNumber: '1',
            joiningDate: '2024-01-15',
            feeStatus: 'Paid',
            photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%232563eb" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="white"%3ERK%3C/text%3E%3C/svg%3E'
        },
        {
            id: '2',
            name: 'Priya Sharma',
            email: 'priya.sharma@example.com',
            phone: '9876543212',
            guardianName: 'Mrs. Sharma',
            guardianPhone: '9876543213',
            hostelBlock: 'B',
            roomNumber: '202',
            bedNumber: '2',
            joiningDate: '2024-02-20',
            feeStatus: 'Pending',
            photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%2310b981" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="white"%3EPS%3C/text%3E%3C/svg%3E'
        },
        {
            id: '3',
            name: 'Amit Patel',
            email: 'amit.patel@example.com',
            phone: '9876543214',
            guardianName: 'Mr. Patel',
            guardianPhone: '9876543215',
            hostelBlock: 'A',
            roomNumber: '103',
            bedNumber: '1',
            joiningDate: '2024-03-10',
            feeStatus: 'Paid',
            photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f59e0b" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="white"%3EAP%3C/text%3E%3C/svg%3E'
        }
    ],

    rooms: [
        { id: '1', hostelBlock: 'A', roomNumber: '101', totalBeds: 4, occupiedBeds: 1, available: true },
        { id: '2', hostelBlock: 'A', roomNumber: '102', totalBeds: 4, occupiedBeds: 4, available: false },
        { id: '3', hostelBlock: 'A', roomNumber: '103', totalBeds: 4, occupiedBeds: 1, available: true },
        { id: '4', hostelBlock: 'B', roomNumber: '201', totalBeds: 3, occupiedBeds: 0, available: true },
        { id: '5', hostelBlock: 'B', roomNumber: '202', totalBeds: 3, occupiedBeds: 1, available: true },
        { id: '6', hostelBlock: 'C', roomNumber: '301', totalBeds: 2, occupiedBeds: 0, available: true }
    ],

    payments: [
        {
            id: '1',
            studentId: '1',
            studentName: 'Raj Kumar',
            amount: 15000,
            paymentDate: '2024-01-15',
            paymentMethod: 'UPI',
            status: 'Completed',
            receipt: 'RCP001'
        },
        {
            id: '2',
            studentId: '3',
            studentName: 'Amit Patel',
            amount: 15000,
            paymentDate: '2024-03-10',
            paymentMethod: 'Bank Transfer',
            status: 'Completed',
            receipt: 'RCP002'
        }
    ],

    complaints: [
        {
            id: '1',
            studentId: '1',
            studentName: 'Raj Kumar',
            category: 'Maintenance',
            subject: 'AC not working',
            description: 'The air conditioner in room 101 is not cooling properly.',
            date: '2024-12-10',
            status: 'In Progress',
            priority: 'High'
        },
        {
            id: '2',
            studentId: '2',
            studentName: 'Priya Sharma',
            category: 'Food',
            subject: 'Mess food quality',
            description: 'The quality of mess food needs improvement.',
            date: '2024-12-12',
            status: 'Pending',
            priority: 'Medium'
        }
    ],

    visitors: [
        {
            id: '1',
            studentId: '1',
            studentName: 'Raj Kumar',
            visitorName: 'Mr. Kumar',
            relationship: 'Father',
            phone: '9876543211',
            purpose: 'Personal Visit',
            checkIn: '2024-12-13 10:00',
            checkOut: '2024-12-13 15:00',
            date: '2024-12-13'
        },
        {
            id: '2',
            studentId: '2',
            studentName: 'Priya Sharma',
            visitorName: 'Mrs. Sharma',
            relationship: 'Mother',
            phone: '9876543213',
            purpose: 'Parent-Teacher Meeting',
            checkIn: '2024-12-12 14:00',
            checkOut: '2024-12-12 17:00',
            date: '2024-12-12'
        }
    ],

    users: [
        {
            id: '1',
            name: 'Admin User',
            email: 'admin@hostel.com',
            password: 'admin123', // In production, this should be hashed
            role: 'admin'
        },
        {
            id: '2',
            name: 'Raj Kumar',
            email: 'raj.kumar@example.com',
            password: 'student123',
            role: 'student',
            studentId: '1'
        },
        {
            id: '3',
            name: 'Warden Singh',
            email: 'warden@hostel.com',
            password: 'warden123',
            role: 'warden'
        }
    ]
};

// ========================================
// LocalStorage Utilities
// ========================================

class DataStore {
    constructor() {
        this.initializeData();
    }

    // Initialize data if not exists
    initializeData() {
        if (!localStorage.getItem('hms_students')) {
            localStorage.setItem('hms_students', JSON.stringify(initialData.students));
        }
        if (!localStorage.getItem('hms_rooms')) {
            localStorage.setItem('hms_rooms', JSON.stringify(initialData.rooms));
        }
        if (!localStorage.getItem('hms_payments')) {
            localStorage.setItem('hms_payments', JSON.stringify(initialData.payments));
        }
        if (!localStorage.getItem('hms_complaints')) {
            localStorage.setItem('hms_complaints', JSON.stringify(initialData.complaints));
        }
        if (!localStorage.getItem('hms_visitors')) {
            localStorage.setItem('hms_visitors', JSON.stringify(initialData.visitors));
        }
        if (!localStorage.getItem('hms_users')) {
            localStorage.setItem('hms_users', JSON.stringify(initialData.users));
        }
    }

    // Generic getter
    getData(key) {
        const data = localStorage.getItem(`hms_${key}`);
        return data ? JSON.parse(data) : [];
    }

    // Generic setter
    setData(key, data) {
        localStorage.setItem(`hms_${key}`, JSON.stringify(data));
    }

    // Get all students
    getStudents() {
        return this.getData('students');
    }

    // Add student
    addStudent(student) {
        const students = this.getStudents();
        student.id = Date.now().toString();
        students.push(student);
        this.setData('students', students);
        return student;
    }

    // Update student
    updateStudent(id, updatedData) {
        const students = this.getStudents();
        const index = students.findIndex(s => s.id === id);
        if (index !== -1) {
            students[index] = { ...students[index], ...updatedData };
            this.setData('students', students);
            return students[index];
        }
        return null;
    }

    // Delete student
    deleteStudent(id) {
        const students = this.getStudents();
        const filtered = students.filter(s => s.id !== id);
        this.setData('students', filtered);
        return true;
    }

    // Get student by ID
    getStudentById(id) {
        const students = this.getStudents();
        return students.find(s => s.id === id);
    }

    // Rooms
    getRooms() {
        return this.getData('rooms');
    }

    updateRoom(id, updatedData) {
        const rooms = this.getRooms();
        const index = rooms.findIndex(r => r.id === id);
        if (index !== -1) {
            rooms[index] = { ...rooms[index], ...updatedData };
            this.setData('rooms', rooms);
            return rooms[index];
        }
        return null;
    }

    // Payments
    getPayments() {
        return this.getData('payments');
    }

    addPayment(payment) {
        const payments = this.getPayments();
        payment.id = Date.now().toString();
        payments.push(payment);
        this.setData('payments', payments);
        return payment;
    }

    // Complaints
    getComplaints() {
        return this.getData('complaints');
    }

    addComplaint(complaint) {
        const complaints = this.getComplaints();
        complaint.id = Date.now().toString();
        complaint.date = new Date().toISOString().split('T')[0];
        complaint.status = 'Pending';
        complaints.push(complaint);
        this.setData('complaints', complaints);
        return complaint;
    }

    updateComplaint(id, updatedData) {
        const complaints = this.getComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index !== -1) {
            complaints[index] = { ...complaints[index], ...updatedData };
            this.setData('complaints', complaints);
            return complaints[index];
        }
        return null;
    }

    // Visitors
    getVisitors() {
        return this.getData('visitors');
    }

    addVisitor(visitor) {
        const visitors = this.getVisitors();
        visitor.id = Date.now().toString();
        visitor.date = new Date().toISOString().split('T')[0];
        visitors.push(visitor);
        this.setData('visitors', visitors);
        return visitor;
    }

    // Users
    getUsers() {
        return this.getData('users');
    }

    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(u => u.email === email);
    }

    addUser(user) {
        const users = this.getUsers();
        user.id = Date.now().toString();
        users.push(user);
        this.setData('users', users);
        return user;
    }

    // Dashboard Stats
    getDashboardStats() {
        const students = this.getStudents();
        const rooms = this.getRooms();
        const complaints = this.getComplaints();
        const payments = this.getPayments();

        const totalBeds = rooms.reduce((sum, room) => sum + room.totalBeds, 0);
        const occupiedBeds = rooms.reduce((sum, room) => sum + room.occupiedBeds, 0);
        const availableBeds = totalBeds - occupiedBeds;

        const pendingComplaints = complaints.filter(c => c.status === 'Pending').length;

        const monthlyRevenue = payments
            .filter(p => {
                const paymentDate = new Date(p.paymentDate);
                const now = new Date();
                return paymentDate.getMonth() === now.getMonth() &&
                    paymentDate.getFullYear() === now.getFullYear();
            })
            .reduce((sum, p) => sum + p.amount, 0);

        return {
            totalStudents: students.length,
            availableBeds,
            occupiedBeds,
            totalBeds,
            pendingComplaints,
            monthlyRevenue,
            totalComplaints: complaints.length,
            totalPayments: payments.length
        };
    }
}

// Export singleton instance
const dataStore = new DataStore();
