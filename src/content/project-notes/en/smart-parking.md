## Local control and a central event history

My teammates built the sensing and gate nodes. The first publishes occupancy. The second subscribes to lot status, controls the gate and reports entries and exits. The central subscriber records events by MQTT topic in SQLite and serves them through Flask.

```mermaid
flowchart TB
  accTitle: Smart Parking devices and central service
  accDescr: RPi1 publishes parking state and RPi2 publishes gate events to the Mosquitto broker on RPi3. RPi2 also subscribes to lot status. The central subscriber records messages in SQLite for the Flask dashboard.
  subgraph devices["Sensing and control devices"]
    P1["RPi1 · slot sensors / LEDs"]
    P2["RPi2 · gate / buzzer"]
  end
  P1 -->|Slot state · heartbeat| B
  P2 <-->|Gate events · heartbeat / lot status| B
  subgraph central["RPi3 · central service"]
    B["Mosquitto · MQTT broker"] --> S["MQTT subscriber"]
    S --> D[("SQLite · state / events")]
    D --> W["Flask · dashboard / API"]
  end
```

## What a missed heartbeat tells us

The [central subscriber](https://github.com/GIRIBUIN/RPI-Parking-service-driver/blob/main/rpi3/mqtt_handler.py) marks a device offline when its last heartbeat is more than five seconds old by default. It reports status to the kernel module through `/dev` for inspection through `/proc`.

The flag indicates a missing signal. It cannot distinguish hardware failure from network delay or recover a device automatically.
