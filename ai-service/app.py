from flask import Flask,request,jsonify
from flask_cors import CORS
import datetime


app=Flask(__name__)

CORS(app)



@app.route("/predict",methods=["POST"])
def predict():


    data=request.json


    expiry=data["expiry"]


    today=datetime.date.today()

    expiry_date=datetime.datetime.strptime(
        expiry,
        "%Y-%m-%d"
    ).date()



    days=(expiry_date-today).days



    if days<=0:

        score=20
        status="Expired"


    elif days<=2:

        score=60
        status="Consume Quickly"


    else:

        score=95
        status="Fresh"



    return jsonify({

        "score":score,

        "status":status,

        "days_left":days

    })




app.run(
host="0.0.0.0",
port=7000
)