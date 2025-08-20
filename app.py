from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


feedbacks = []

@app.route('/')
def index():
    return render_template("index.html", title="Feedback Panel")

@app.route('/api/feedback', methods=['POST'])
def submit_feedback():
    data = request.get_json()
    name = data.get("name", "").strip()
    message = data.get("message", "").strip()

    if not name or not message:
        return jsonify({"error": "Name and message are required."}), 400

    feedbacks.append({"name": name, "message": message})
    return jsonify({"message": "Thank you for your feedback!"})

@app.route('/api/feedbacks')
def get_feedbacks():
    return jsonify(feedbacks)

if __name__ == '__main__':
    app.run(debug=True)
