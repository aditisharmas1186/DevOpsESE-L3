# app.py
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    # This is the message you will see in your browser
    return '<h1>Hello DevOps! This app was built by Jenkins!</h1>'

if __name__ == '_main_':
    # Runs the app on all network interfaces (0.0.0.0) at port 8080
    app.run(host='0.0.0.0', port=8080)