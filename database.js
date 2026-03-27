

const customers = [
    {
        id: 1,
        customerId: "SHRUTI001",
        username: "shrutik",
        password: "password123",
        name: "Shruti Kumari",
        email: "shruti@email.com",
        mobile: "9876543210",
        accountNo: "1234567890",
        accountType: "Savings",
        balance: 124567.89,
        transactions: [
            { date: "2024-01-15", description: "Amazon.in", amount: -1299, type: "debit" },
            { date: "2024-01-14", description: "Salary Credit", amount: 45000, type: "credit" },
            { date: "2024-01-12", description: "Electricity Bill", amount: -2500, type: "debit" }
        ]
    },
    {
        id: 2,
        customerId: "SHRUTI002",
        username: "rajesh",
        password: "rajesh123",
        name: "Rajesh Kumar",
        email: "rajesh@email.com",
        mobile: "9876543211",
        accountNo: "1234567891",
        accountType: "Current",
        balance: 500000,
        transactions: [
            { date: "2024-01-15", description: "Rent Received", amount: 25000, type: "credit" },
            { date: "2024-01-13", description: "Office Supplies", amount: -5000, type: "debit" }
        ]
    },
    {
        id: 3,
        customerId: "SHRUTI003",
        username: "priya",
        password: "priya123",
        name: "Priya Singh",
        email: "priya@email.com",
        mobile: "9876543212",
        accountNo: "1234567892",
        accountType: "Savings",
        balance: 75000,
        transactions: [
            { date: "2024-01-14", description: "Flipkart", amount: -2000, type: "debit" },
            { date: "2024-01-10", description: "Salary", amount: 35000, type: "credit" }
        ]
    }
];

// Function to get customer by username and password
function authenticateUser(username, password) {
    return customers.find(c => c.username === username && c.password === password);
}

// Function to get customer by customer ID
function getCustomerById(customerId) {
    return customers.find(c => c.customerId === customerId);
}

// Function to add new customer (registration)
function addNewCustomer(customerData) {
    const newId = customers.length + 1;
    const newCustomer = {
        id: newId,
        customerId: `SHRUTI00${newId}`,
        username: customerData.username,
        password: customerData.password,
        name: customerData.name,
        email: customerData.email,
        mobile: customerData.mobile,
        accountNo: `123456789${newId}`,
        accountType: customerData.accountType || "Savings",
        balance: 0, // New account starts with 0 balance
        transactions: []
    };
    
    customers.push(newCustomer);
    return newCustomer;
}

// Function to update balance after transaction
function updateBalance(customerId, amount, description) {
    const customer = customers.find(c => c.customerId === customerId);
    if (customer) {
        customer.balance += amount;
        customer.transactions.unshift({
            date: new Date().toISOString().split('T')[0],
            description: description,
            amount: amount,
            type: amount > 0 ? 'credit' : 'debit'
        });
    }
    return customer;
}