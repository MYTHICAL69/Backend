from flask import Flask, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Flask Server | Unit 1</title>
        <style>
            body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; }
            .card { max-width: 640px; margin: 0 auto; background: #1e293b; padding: 28px; border-radius: 14px; border: 1px solid #334155; }
            h1 { margin-top: 0; color: #38bdf8; }
            code { background: #0f172a; padding: 2px 6px; border-radius: 4px; color: #a5f3fc; }
            a { color: #38bdf8; }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>Flask Server Running</h1>
            <p><strong>Student:</strong> Dhruv Puravia (SAP ID: 590018681)</p>
            <p><strong>Course:</strong> Backend Development (CSFS3008P)</p>
            <p>Available JSON endpoints:</p>
            <ul>
                <li><a href="/health"><code>GET /health</code></a></li>
                <li><a href="/api/student"><code>GET /api/student</code></a></li>
            </ul>
        </div>
    </body>
    </html>
    """


@app.route("/health")
def health():
    return jsonify({"status": "healthy", "framework": "Flask"})


@app.route("/api/student")
def student_info():
    return jsonify({
        "name": "Dhruv Puravia",
        "sap_id": "590018681",
        "batch": "05 (Core)",
        "course": "CSFS3008P"
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
