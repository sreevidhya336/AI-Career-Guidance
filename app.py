from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os
import requests
import uuid
from werkzeug.utils import secure_filename
import PyPDF2
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "..", "database", "career.db")

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL = "qwen2.5:3b"

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
ALLOWED_EXTENSIONS = {"pdf"}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
def get_connection():
    return sqlite3.connect(DB_PATH)


def create_database():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

    conn = get_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT,
            education TEXT,
            skills TEXT,
            interest TEXT
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS chat_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT,
            conversation_id TEXT NOT NULL,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    columns = [
        row[1] for row in conn.execute(
            "PRAGMA table_info(chat_history)"
        ).fetchall()
    ]

    if "user_email" not in columns:
        conn.execute("""
            ALTER TABLE chat_history
            ADD COLUMN user_email TEXT
        """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS resumes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT NOT NULL,
            filename TEXT NOT NULL,
            file_path TEXT NOT NULL,
            resume_score INTEGER,
            analysis TEXT,
            uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()
@app.route("/")
def home():
    return jsonify({
        "message": "AI Career Guidance Backend is Running!"
    })

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    education = data.get("education", "").strip()
    skills = data.get("skills", "").strip()
    interest = data.get("interest", "").strip()

    if not all([name, email, education, skills, interest]):
        return jsonify({
            "error": "Please fill all registration details."
        }), 400

    conn = get_connection()

    try:
        existing = conn.execute(
            "SELECT email FROM students WHERE LOWER(email) = ?",
            (email,)
        ).fetchone()

        if existing:
            return jsonify({
                "success": False,
                "already_registered": True,
                "message": "This email is already registered. Please login."
            }), 409

        conn.execute("""
            INSERT INTO students
            (name, email, education, skills, interest)
            VALUES (?, ?, ?, ?, ?)
        """, (name, email, education, skills, interest))

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Registration successful!"
        }), 200

    except Exception as e:
        conn.rollback()
        print("Registration Error:", str(e))
        return jsonify({
            "error": "Registration failed."
        }), 500

    finally:
        conn.close()

@app.route("/resume/upload", methods=["POST"])
def upload_resume():

    email = request.form.get("email", "").strip().lower()
    file = request.files.get("resume")

    if not email or not file:
        return jsonify({"error": "Email and resume are required."}), 400

    if not file.filename.lower().endswith(".pdf"):
        return jsonify({"error": "Only PDF resumes are allowed."}), 400

    conn = get_connection()

    student = conn.execute(
        "SELECT email FROM students WHERE LOWER(email) = ?",
        (email,)
    ).fetchone()

    if not student:
        conn.close()
        return jsonify({"error": "Please register first."}), 404

    filename = secure_filename(file.filename)
    unique_filename = str(uuid.uuid4()) + "_" + filename
    file_path = os.path.join(UPLOAD_FOLDER, unique_filename)

    file.save(file_path)

    try:
        reader = PyPDF2.PdfReader(file_path)
        resume_text = ""

        for page in reader.pages:
            resume_text += page.extract_text() or ""

        if not resume_text.strip():
            os.remove(file_path)
            conn.close()
            return jsonify({
                "error": "Could not read text from this PDF."
            }), 400

        conn.execute("""
            INSERT INTO resumes
            (user_email, filename, file_path)
            VALUES (?, ?, ?)
        """, (email, filename, file_path))

        conn.commit()
        conn.close()

        return jsonify({
            "message": "Resume uploaded successfully!",
            "filename": filename,
            "resume_text": resume_text
        })

    except Exception as e:
        if os.path.exists(file_path):
            os.remove(file_path)

        conn.close()
        print("Resume Upload Error:", str(e))

        return jsonify({"error": "Resume upload failed."}), 500
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()

    if not email:
        return jsonify({"error": "Email is required."}), 400

    conn = get_connection()

    student = conn.execute("""
        SELECT name, email, education, skills, interest
        FROM students
        WHERE LOWER(email) = ?
    """, (email,)).fetchone()

    conn.close()

    if not student:
        return jsonify({
            "error": "Email not registered. Please register first."
        }), 404

    return jsonify({
        "student": {
            "name": student[0],
            "email": student[1],
            "education": student[2],
            "skills": student[3],
            "interest": student[4]
        }
    })
@app.route("/chat/history", methods=["GET"])
def get_chat_history():

    user_email = request.args.get("email", "").strip().lower()
    conversation_id = request.args.get("conversation_id", "")

    if not user_email or not conversation_id:
        return jsonify({"messages": []})

    conn = get_connection()

    rows = conn.execute("""
        SELECT role, content
        FROM chat_history
        WHERE user_email = ? AND conversation_id = ?
        ORDER BY id ASC
        LIMIT 50
    """, (user_email, conversation_id)).fetchall()

    conn.close()

    return jsonify({
        "messages": [
            {"role": role, "content": content}
            for role, content in rows
        ]
    })
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}

    message = data.get("message", "").strip()
    user_email = data.get("email", "").strip().lower()
    conversation_id = data.get("conversation_id") or str(uuid.uuid4())

    if not message or not user_email:
        return jsonify({"error": "Email and message are required."}), 400

    conn = get_connection()

    student = conn.execute(
        "SELECT email FROM students WHERE LOWER(email) = ?",
        (user_email,)
    ).fetchone()

    if not student:
        conn.close()
        return jsonify({"error": "Please register first."}), 401

    previous_messages = conn.execute("""
        SELECT role, content
        FROM chat_history
        WHERE user_email = ? AND conversation_id = ?
        ORDER BY id DESC
        LIMIT 8
    """, (user_email, conversation_id)).fetchall()

    conn.close()
    previous_messages.reverse()

    messages = [{
        "role": "system",
        "content": """
You are a professional AI Career Guidance Assistant.
Give clear, helpful and complete answers.
Use simple English.
Answer the exact question.
Use headings and bullet points when useful.
Keep simple answers short and detailed answers complete.
"""
    }]

    for role, content in previous_messages:
        messages.append({"role": role, "content": content})

    messages.append({"role": "user", "content": message})

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "messages": messages,
                "stream": False,
                "keep_alive": "30m",
                "options": {
                    "num_predict": 600,
                    "num_ctx": 2048,
                    "temperature": 0.3
                }
            },
            timeout=180
        )

        response.raise_for_status()

        ai_reply = response.json().get(
            "message", {}
        ).get("content", "").strip()

        if not ai_reply:
            raise ValueError("Empty response from Ollama")

        conn = get_connection()

        conn.execute("""
            INSERT INTO chat_history
            (user_email, conversation_id, role, content)
            VALUES (?, ?, ?, ?)
        """, (user_email, conversation_id, "user", message))

        conn.execute("""
            INSERT INTO chat_history
            (user_email, conversation_id, role, content)
            VALUES (?, ?, ?, ?)
        """, (user_email, conversation_id, "assistant", ai_reply))

        conn.commit()
        conn.close()

        return jsonify({
            "reply": ai_reply,
            "conversation_id": conversation_id
        })

    except requests.exceptions.ConnectionError:
        return jsonify({"error": "Ollama is not running."}), 500

    except requests.exceptions.Timeout:
        return jsonify({"error": "AI response is taking too long."}), 504

    except Exception as e:
        print("AI Error:", str(e))
        return jsonify({"error": "Unable to get AI response."}), 500
        # UPDATE STUDENT PROFILE
@app.route("/profile/update", methods=["POST"])
def update_profile():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    name = data.get("name", "").strip()
    education = data.get("education", "").strip()
    skills = data.get("skills", "").strip()
    interest = data.get("interest", "").strip()

    if not all([email, name, education, skills, interest]):
        return jsonify({"error": "Please fill all profile details."}), 400

    conn = get_connection()

    try:
        cursor = conn.execute("""
            UPDATE students
            SET name = ?, education = ?, skills = ?, interest = ?
            WHERE LOWER(email) = ?
        """, (name, education, skills, interest, email))

        if cursor.rowcount == 0:
            return jsonify({"error": "Student profile not found."}), 404

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Profile updated successfully!",
            "student": {
                "name": name,
                "email": email,
                "education": education,
                "skills": skills,
                "interest": interest
            }
        }), 200

    except Exception as e:
        conn.rollback()
        print("Profile Update Error:", str(e))
        return jsonify({"error": "Profile update failed."}), 500

    finally:
        conn.close()
if __name__ == "__main__":
    create_database()
    app.run(debug=True, port=5000)