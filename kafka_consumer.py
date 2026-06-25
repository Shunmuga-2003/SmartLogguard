from kafka import KafkaConsumer, KafkaProducer
import json
from model import predict_anomaly

KAFKA_BOOTSTRAP = "localhost:9092"


def start_kafka_consumer(model):
    consumer = KafkaConsumer(
        "raw-logs",
        bootstrap_servers=KAFKA_BOOTSTRAP,
        value_deserializer=lambda v: json.loads(v.decode("utf-8")),
        auto_offset_reset="earliest",
        group_id="ml-service-group"
    )

    producer = KafkaProducer(
        bootstrap_servers=KAFKA_BOOTSTRAP,
        value_serializer=lambda v: json.dumps(v).encode("utf-8")
    )

    print("Kafka consumer started, listening on raw-logs...")

    for message in consumer:
        log = message.value
        features = [
            log.get("errorRate", 0),
            log.get("responseTimeMs", 0),
            log.get("errorCount", 0),
            log.get("warnCount", 0),
            10
        ]

        score, is_anomaly = predict_anomaly(model, features)

        if is_anomaly:
            alert = {
                "serviceName": log.get("serviceName"),
                "score": score,
                "isAnomaly": is_anomaly
            }
            producer.send("anomaly-alerts", alert)
            print(f"Anomaly published: {alert}")