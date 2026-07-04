from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
import sqlite3
from werkzeug.security import check_password_hash
from datetime import timedelta
import os

# Load environment variables from .env file if present
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

app = Flask(__name__)
app.secret_key = os.environ.get('FLASK_SECRET_KEY', 'dev-secret-key-change-in-production')
app.permanent_session_lifetime = timedelta(minutes=30)

def get_db_connection():
    db_path = app.config.get('DATABASE', 'database.db')
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn

from openai import OpenAI

# Initialize the OpenAI client for NVIDIA NIM
nvidia_api_key = os.environ.get('NVIDIA_API_KEY')
if not nvidia_api_key:
    print("WARNING: NVIDIA_API_KEY environment variable is not set. Chatbot will not work.")
    print("Copy .env.example to .env and add your API key.")

client = OpenAI(
  base_url="https://integrate.api.nvidia.com/v1",
  api_key=nvidia_api_key or ""
)

chat_history = []
company_background = ""

def init_chatbot():
    global company_background
    try:
        from bs4 import BeautifulSoup
        import glob
        
        text_content = []
        for file in glob.glob("templates/**/*.html", recursive=True):
            with open(file, 'r', encoding='utf-8') as f:
                soup = BeautifulSoup(f.read(), 'html.parser')
                text_content.append(soup.get_text(separator=' ', strip=True))
                
        # The model supports up to 16384 tokens, so we can pass a lot of context.
        # We slice to ensure we don't accidentally blow up the context window.
        company_background = "\n".join(text_content)[:25000]
        print("Chatbot background loaded successfully. Ready to use OpenAI API.")
    except Exception as e:
        print(f"Failed to load background: {e}")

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
        email = request.form.get('email')
        password = request.form.get('password')
        
        conn = get_db_connection()
        admin = conn.execute("SELECT * FROM admin WHERE email = ?", (email,)).fetchone()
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
    replies = conn.execute("SELECT * FROM replies ORDER BY timestamp ASC").fetchall()
    conn.close()
    
    contacts_list = []
    for c in contacts:
        c_dict = dict(c)
        c_dict['replies'] = [dict(r) for r in replies if r['contact_id'] == c['id']]
        contacts_list.append(c_dict)
    
    return render_template('admin_dashboard.html', contacts=contacts_list, count=len(contacts_list))

@app.route('/admin_analytics')
def admin_analytics():
    if 'admin_logged_in' not in session:
        return redirect(url_for('admin_login'))
        
    conn = get_db_connection()
    contacts = conn.execute("SELECT * FROM contacts").fetchall()
    conn.close()
    
    total = len(contacts)
    demos_booked = sum(1 for c in contacts if 'demo' in (c['tags'] or ''))
    
    country_counts = {}
    job_counts = {}
    date_counts = {}
    
    for c in contacts:
        country = c['country'] or 'Other'
        job = c['job_title'] or 'Other'
        date = c['timestamp'].split(' ')[0]
        
        country_counts[country] = country_counts.get(country, 0) + 1
        job_counts[job] = job_counts.get(job, 0) + 1
        date_counts[date] = date_counts.get(date, 0) + 1
        
    top_country = max(country_counts.items(), key=lambda x: x[1])[0] if country_counts else "N/A"
    top_country_pct = int((country_counts[top_country] / total * 100)) if total > 0 else 0
    
    return render_template('admin_analytics.html', 
        total=total, 
        demos_booked=demos_booked, 
        top_country=top_country,
        top_country_pct=top_country_pct,
        country_counts=country_counts,
        job_counts=job_counts,
        date_counts=date_counts
    )

@app.route('/api/admin/reply/<int:contact_id>', methods=['POST'])
def admin_reply(contact_id):
    if 'admin_logged_in' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    
    data = request.get_json()
    message = data.get('message')
    if not message:
        return jsonify({'error': 'Message is required'}), 400
        
    conn = get_db_connection()
    conn.execute('INSERT INTO replies (contact_id, message) VALUES (?, ?)', (contact_id, message))
    conn.execute("UPDATE contacts SET status='replied' WHERE id=?", (contact_id,))
    conn.commit()
    
    # fetch the newly created reply
    reply = conn.execute("SELECT * FROM replies WHERE contact_id=? ORDER BY timestamp DESC LIMIT 1", (contact_id,)).fetchone()
    conn.close()
    
    return jsonify({'success': True, 'reply': dict(reply)})

@app.route('/admin_logout')
def admin_logout():
    session.pop('admin_logged_in', None)
    return redirect(url_for('admin_login'))

@app.route('/api/chat', methods=['POST'])
def api_chat():
    global chat_history, company_background, client
    data = request.get_json()
    user_msg = data.get('message', '')
    
    try:
        # Build the messages array with company background as the system prompt
        messages = [
            {
                "role": "system", 
                "content": f"You are a helpful AI assistant for an AI solutions company called 'AI Solutions'. Use the following background information about the company to answer the user's question accurately. Keep the answer concise and professional.\n\nCompany Background:\n{company_background}"
            }
        ]
        
        # Append existing chat history
        messages.extend(chat_history)
        
        # Append the new user message
        messages.append({"role": "user", "content": user_msg})
        
        # Call the API using the user's snippet
        completion = client.chat.completions.create(
            model="z-ai/glm-5.2",
            messages=messages,
            temperature=1,
            top_p=1,
            max_tokens=4096,
            seed=42,
            stream=False # keep false so frontend gets a JSON response immediately
        )
        
        answer = completion.choices[0].message.content
        
        # Save to chat history to keep it conversational
        chat_history.append({"role": "user", "content": user_msg})
        chat_history.append({"role": "assistant", "content": answer})
        
        return jsonify({'response': answer})
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Chat API error: {e}")
        return jsonify({'response': "Sorry, there was an error processing your request."})

if __name__ == '__main__':
    if not os.path.exists('database.db'):
        from init_db import init_db
        init_db()
    init_chatbot()
    app.run(debug=True, port=5000, use_reloader=False)
