from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/speech", methods=["POST"])
def speech():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    print("Received file:", file.filename)

    return jsonify({
        "text": "Audio received successfully"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)