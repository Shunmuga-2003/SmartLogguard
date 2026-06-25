import requests
import random
import time

SPRING_BOOT_URL = "http://localhost:8080/api/logs/send"

SERVICES = [
    "payment-service",
    "auth-service",
    "order-service",
    "inventory-service"
]

NORMAL_MESSAGES = [
    "Request processed successfully",
    "User authenticated",
    "Order created",
    "Cache hit for product lookup",
]

ERROR_MESSAGES = [
    "Database connection timeout",
    "NullPointerException in service layer",
    "Payment gateway unreachable",
    "Request queue overflow",
]


def generate_normal_log():
    return {
        "serviceName": random.choice(SERVICES),
        "logLevel": "INFO",
        "message": random.choice(NORMAL_MESSAGES),
        "responseTimeMs": round(random.uniform(80, 300), 2),
        "errorCount": random.randint(0, 1),
        "warnCount": random.randint(0, 2),
        "errorRate": round(random.uniform(0.0, 0.08), 2),
    }


def generate_anomaly_log():
    return {
        "serviceName": random.choice(SERVICES),
        "logLevel": "ERROR",
        "message": random.choice(ERROR_MESSAGES),
        "responseTimeMs": round(random.uniform(2000, 6000), 2),
        "errorCount": random.randint(5, 15),
        "warnCount": random.randint(3, 10),
        "errorRate": round(random.uniform(0.4, 0.9), 2),
    }


def send_log(log_data):
    try:
        response = requests.post(SPRING_BOOT_URL, json=log_data)
        status = "OK" if response.status_code == 200 else "FAIL"
        tag = "ANOMALY" if log_data["errorRate"] > 0.3 else "normal"
        print(f"[{status}] [{tag}] {log_data['serviceName']} | "
              f"errorRate={log_data['errorRate']} | "
              f"responseTime={log_data['responseTimeMs']}ms")
    except Exception as e:
        print(f"Failed to send log: {e}")


def run_simulation():
    print("Starting log simulator... Press Ctrl+C to stop\n")
    while True:
        # 85% normal, 15% anomaly
        if random.random() < 0.15:
            log = generate_anomaly_log()
        else:
            log = generate_normal_log()

        send_log(log)
        time.sleep(random.uniform(0.5, 1.5))


if __name__ == "__main__":
    run_simulation()