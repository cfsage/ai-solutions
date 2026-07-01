from flask import Flask, render_template, request, redirect, url_for, session, flash
import sqlite3
from werkzeug.security import check_password_hash
from datetime import timedelta
import os

app = Flask(__name__)
app.secret_key = 'super-secret-key-ai-solutions'
app.permanent_session_lifetime = timedelta(minutes=30)

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/solutions')
def solutions():
    return render_template('solutions.html')

@app.route('/cases')
def cases():
    return render_template('cases.html')

@app.route('/feedback')
def feedback():
    return render_template('feedback.html')

@app.route('/articles')
def articles():
    return render_template('articles.html')

@app.route('/article/nlp')
def article_nlp():
    return render_template('article_nlp.html')

@app.route('/article/ml')
def article_ml():
    return render_template('article_ml.html')

@app.route('/article/cv')
def article_cv():
    return render_template('article_cv.html')

@app.route('/article/nlp2')
def article_nlp2():
    return render_template('article_nlp2.html')

@app.route('/article/ml2')
def article_ml2():
    return render_template('article_ml2.html')

@app.route('/article/cv2')
def article_cv2():
    return render_template('article_cv2.html')

@app.route('/article/compliance')
def article_compliance():
    return render_template('article_compliance.html')

@app.route('/article/product')
def article_product():
    return render_template('article_product.html')

@app.route('/book')
def book():
    return render_template('book.html')

@app.route('/gallery')
def gallery():
    return render_template('gallery.html')

@app.route('/contact', methods=('GET', 'POST'))
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        phone = request.form.get('phone')
        company = request.form.get('company', '')
        country = request.form.get('country', '')
        job_title = request.form.get('job_title', '')
        job_details = request.form.get('job_details')

        if not name or not email or not phone or not job_details:
            flash('Name, Email, Phone, and Job Details are required.', 'error')
        else:
            conn = get_db_connection()
            conn.execute('''
                INSERT INTO contacts (name, email, phone, company, country, job_title, job_details)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (name, email, phone, company, country, job_title, job_details))
            conn.commit()
            conn.close()
            flash('Your inquiry has been submitted successfully!', 'success')
            return redirect(url_for('contact'))
            
    return render_template('contact.html')

@app.route('/admin_login', methods=('GET', 'POST'))
def admin_login():
    if 'admin_logged_in' in session:
        return redirect(url_for('admin_dashboard'))

    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        
        conn = get_db_connection()
        admin = conn.execute("SELECT * FROM admin WHERE username = ?", (username,)).fetchone()
        conn.close()
        
        if admin and check_password_hash(admin['password'], password):
            session.permanent = True
            session['admin_logged_in'] = True
            return redirect(url_for('admin_dashboard'))
        else:
            flash('Invalid credentials. Please try again.', 'error')
            
    return render_template('admin_login.html')

@app.route('/admin_dashboard')
def admin_dashboard():
    if 'admin_logged_in' not in session:
        return redirect(url_for('admin_login'))
        
    conn = get_db_connection()
    contacts = conn.execute("SELECT * FROM contacts ORDER BY timestamp DESC").fetchall()
    conn.close()
    
    return render_template('admin_dashboard.html', contacts=contacts, count=len(contacts))

@app.route('/admin_analytics')
def admin_analytics():
    if 'admin_logged_in' not in session:
        return redirect(url_for('admin_login'))
    return render_template('admin_analytics.html')

@app.route('/admin_logout')
def admin_logout():
    session.pop('admin_logged_in', None)
    return redirect(url_for('admin_login'))

if __name__ == '__main__':
    if not os.path.exists('database.db'):
        from init_db import init_db
        init_db()
    app.run(debug=True, port=5000)
