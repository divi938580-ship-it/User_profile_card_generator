r"""Profile Card Generator (starter). Complete every TODO, then delete the TODO comments.

Run it:
    Windows:        python -m venv .venv
                    .venv\Scripts\python -m pip install -r requirements.txt
                    .venv\Scripts\python app.py
    macOS / Linux:  python3 -m venv .venv
                    .venv/bin/python -m pip install -r requirements.txt
                    .venv/bin/python app.py
Then open http://127.0.0.1:5000
"""
import os

from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

app = Flask(__name__)


@app.get("/")
def home():
    return app.send_static_file("index.html")


def validate(data):
    """Validate profile information."""
    if not isinstance (data,dict):
        return None, {"form":"Send the profile as a JSON object."}
    errors = {}
    profile = {}

    fields={
        "name": MAX_NAME,
        "bio":MAX_BIO,
        "image_url":MAX_URL
    }
    for field, max_length in fields.items():

        value = value.strip
                
        if not value:
            errors[field] = f"{field} is required."
            continue

        if len(value) > max_length:
            errors[field] = f"{field} must be at most {max_length} characters."
            continue

        if field == "image_url" and not value.startswith("https://"):
                        errors[field] = "Image URL must start with https://"
                        continue

        profile[field] = value

    return profile, errors

@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))

    if errors:
        return jsonify({"errors": errors}), 400

    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", "5000")))
