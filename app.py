from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import hashlib
import os
import random
import string

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# Database file path – now in the same folder
DB_PATH = os.path.join(os.path.dirname(__file__), 'customers.db')

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    # Users table
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            mobile TEXT NOT NULL,
            pan TEXT UNIQUE NOT NULL,
            aadhar TEXT UNIQUE NOT NULL,
            account_type TEXT NOT NULL,
            initial_deposit REAL,
            account_no TEXT UNIQUE NOT NULL,
            balance REAL DEFAULT 0,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    # Transactions table
    c.execute('''
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            description TEXT NOT NULL,
            amount REAL NOT NULL,
            type TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# Serve static files – now directly from root
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)

# Registration API
@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    required = ['full_name', 'email', 'mobile', 'pan', 'aadhar', 'account_type', 'initial_deposit', 'password']
    if not all(k in data for k in required):
        return jsonify({'error': 'Missing fields'}), 400

    hashed_password = hashlib.sha256(data['password'].encode()).hexdigest()
    account_no = "SB" + ''.join(random.choices(string.digits, k=9))

    try:
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''
            INSERT INTO users (full_name, email, mobile, pan, aadhar, account_type, initial_deposit, account_no, balance, password)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (data['full_name'], data['email'], data['mobile'], data['pan'],
              data['aadhar'], data['account_type'], data['initial_deposit'],
              account_no, data['initial_deposit'], hashed_password))
        user_id = c.lastrowid
        c.execute('''
            INSERT INTO transactions (user_id, date, description, amount, type)
            VALUES (?, date('now'), ?, ?, 'credit')
        ''', (user_id, "Initial Deposit", data['initial_deposit']))
        conn.commit()
        conn.close()
        return jsonify({'success': True, 'user_id': user_id, 'account_no': account_no, 'message': 'Account created successfully'})
    except sqlite3.IntegrityError as e:
        return jsonify({'error': 'Email, PAN or Aadhar already registered'}), 409

# Login API
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('SELECT id, full_name, password FROM users WHERE email = ? OR mobile = ?', (username, username))
    user = c.fetchone()
    conn.close()

    if user:
        hashed_input = hashlib.sha256(password.encode()).hexdigest()
        if hashed_input == user[2]:
            return jsonify({'success': True, 'user_id': user[0], 'name': user[1]})
    return jsonify({'error': 'Invalid credentials'}), 401

# Dashboard endpoint
@app.route('/api/user/<int:user_id>')
def get_user(user_id):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('SELECT id, full_name, email, mobile, account_no, balance FROM users WHERE id = ?', (user_id,))
    row = c.fetchone()
    if not row:
        return jsonify({'error': 'User not found'}), 404
    c.execute('SELECT date, description, amount, type FROM transactions WHERE user_id = ? ORDER BY date DESC LIMIT 10', (user_id,))
    transactions = [{'date': t[0], 'description': t[1], 'amount': t[2], 'type': t[3]} for t in c.fetchall()]
    user_data = {
        'id': row[0],
        'name': row[1],
        'email': row[2],
        'mobile': row[3],
        'accountNo': row[4],
        'balance': row[5],
        'transactions': transactions
    }
    conn.close()
    return jsonify(user_data)
@app.route('/test')
def test():
    return "<h1>Flask is working!</h1>"

if __name__ == '__main__':
    app.run(debug=True, port=5000)