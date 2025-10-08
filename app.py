from flask import Flask, render_template, request, jsonify
from werkzeug.security import generate_password_hash
import os

app = Flask(__name__, template_folder='templates', static_folder='static')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/hash', methods=['POST'])
def hash_pw():
    pw = request.json.get('password','')
    # demo hashing only — DO NOT use this to log real user passwords
    # using werkzeug's generate_password_hash (PBKDF2) for a safe demo without extra packages
    hashed = generate_password_hash(pw, method='pbkdf2:sha256', salt_length=16)
    return jsonify({'hashed': hashed})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=True, host='127.0.0.1', port=port)
