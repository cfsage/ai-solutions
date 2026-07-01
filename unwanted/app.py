from flask import Flask, render_template, request, jsonify, session, redirect, url_for
import sqlite3
from werkzeug.security import check_password_hash
import datetime

app = Flask(__name__)
app.secret_key = 'super_secret_prototype_key'

# Context processor to inject current year into all templates
@app.context_processor
def inject_globals():
    return {'current_year': datetime.datetime.now().year}

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/solutions')
def solutions():
    return render_template('solutions.html')

@app.route('/cases')
def cases():
    return render_template('cases.html')

@app.route('/testimonials')
def testimonials():
    return render_template('testimonials.html')

@app.route('/blog')
def blog():
    return render_template('blog.html')

@app.route('/gallery')
def gallery():
    return render_template('gallery.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        phone = request.form.get('phone')
        company = request.form.get('company')
        country = request.form.get('country')
        job_title = request.form.get('job_title')
        message = request.form.get('message')

        conn = get_db_connection()
        conn.execute('''
            INSERT INTO inquiries (name, email, phone, company, country, job_title, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (name, email, phone, company, country, job_title, message))
        conn.commit()
        conn.close()

        return redirect(url_for('contact_success'))
    return render_template('contact.html')

@app.route('/contact/success')
def contact_success():
    return render_template('contact_success.html')

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')

        conn = get_db_connection()
        admin = conn.execute('SELECT * FROM admin WHERE username = ?', (username,)).fetchone()
        conn.close()

        if admin and check_password_hash(admin['password_hash'], password):
            session['admin_logged_in'] = True
            return redirect(url_for('admin_dashboard'))
        else:
            return render_template('admin_login.html', error='Invalid credentials')

    return render_template('admin_login.html')

@app.route('/admin/logout')
def admin_logout():
    session.pop('admin_logged_in', None)
    return redirect(url_for('admin_login'))

@app.route('/admin/dashboard')
def admin_dashboard():
    if not session.get('admin_logged_in'):
        return redirect(url_for('admin_login'))

    conn = get_db_connection()
    inquiries = conn.execute('SELECT * FROM inquiries ORDER BY timestamp DESC').fetchall()
    conn.close()

    total_count = len(inquiries)

    # Calculate this month's count
    now = datetime.datetime.now()
    month_start = now.strftime('%Y-%m-01')
    monthly_count = sum(1 for inq in inquiries if inq['timestamp'] and inq['timestamp'] >= month_start)

    return render_template('admin_dashboard.html',
                         inquiries=inquiries,
                         total_count=total_count,
                         monthly_count=monthly_count)

@app.route('/api/chat', methods=['POST'])
def api_chat():
    data = request.get_json()
    message = data.get('message', '').lower()
    
    # Enhanced prototype-level simulated AI responses
    response_text = "I'm the Solu AI assistant. I'd love to help! Could you tell me more about what you're looking for?"
    
    if 'pricing' in message or 'cost' in message or 'price' in message:
        response_text = "Our solutions are custom-tailored to your enterprise needs. Plans start with a free assessment. Visit our Contact page to get a personalised quote from our sales team!"
    elif 'demo' in message or 'book' in message or 'schedule' in message:
        response_text = "Absolutely! You can book a live demo directly from our Contact page. Our team typically responds within one business day. Would you like me to take you there?"
    elif 'human' in message or 'agent' in message or 'support' in message or 'help' in message:
        response_text = "I can connect you with our team! Use the Contact Us form to reach our enterprise specialists, or email us directly at hello@solu.ai."
    elif 'solution' in message or 'product' in message or 'feature' in message or 'what' in message:
        response_text = "We offer AI-powered solutions for Finance, Healthcare, Retail, Logistics, Public Sector, and SaaS companies. Check out our Solutions page for detailed information on each offering!"
    elif 'security' in message or 'privacy' in message or 'gdpr' in message or 'data' in message:
        response_text = "Security is our top priority. We offer SOC2-compliant, GDPR-ready solutions with private VPC deployment options. Your data never leaves your infrastructure."
    elif 'case' in message or 'success' in message or 'example' in message or 'result' in message:
        response_text = "We have amazing success stories! Check out our Case Studies page — clients have seen up to 47% improvement in resolution rates and 2x customer engagement. 📈"
    elif 'hello' in message or 'hi' in message or 'hey' in message:
        response_text = "Hello! 👋 Great to meet you. I'm here to help you learn about Solu.ai's enterprise AI solutions. What would you like to know about?"
    elif 'thank' in message or 'thanks' in message:
        response_text = "You're welcome! 😊 Don't hesitate to reach out if you have more questions. We're always here to help!"
    elif 'integration' in message or 'connect' in message or 'api' in message:
        response_text = "We integrate with 100+ enterprise tools including Salesforce, Jira, Slack, and more. Our REST API makes custom integrations straightforward. Check our Solutions page for details!"

    return jsonify({"reply": response_text})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
