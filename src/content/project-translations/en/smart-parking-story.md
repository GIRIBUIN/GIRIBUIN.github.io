## Is the car still parked, or has the sensor gone quiet?

A healthy sensor may report no change while a car stays parked. If the connection drops, the dashboard can also keep showing the last known state. I needed another signal to tell those situations apart.

Each member of our three-person team took one Raspberry Pi. My teammates handled parking detection and gate control. I set up the central board’s wireless network and MQTT broker and connected the subscriber, SQLite and a Flask dashboard.

## Sharing occupancy data with the gate and the dashboard

I changed central collection from polling to MQTT subscriptions. When the sensor board publishes whether the lot is full, the gate uses that message for control. The central board records occupancy and gate events. The gate can act without querying the dashboard database.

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

## What the last signal tells us

The [central subscriber](https://github.com/GIRIBUIN/RPI-Parking-service-driver/blob/main/rpi3/mqtt_handler.py) receives a heartbeat independently of parking events. It marks a device offline if the device reports that state or if the last signal is older than the default five seconds. I also passed the status to a kernel module through `/dev` and exposed it through `/proc`.

We demonstrated the three boards with physical sensors, a motor and the dashboard in class. A timestamp alone can’t distinguish device failure from network delay. Putting the broker and diagnostics on the same board also means losing the monitoring path when that board fails.

## Criteria to carry forward

A shorter timeout risks false alarms. A longer one delays detection. To evaluate the five-second default, I’d test delayed signals and actual disconnects separately. I’d also check whether the last update time stays visible when the central board goes down.
