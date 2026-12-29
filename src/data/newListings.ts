import type { ProductItem } from './products';

/**
 * Clubbed series listings for:
 * - Invertors/VFD's: 6 TETRANCA Series cards covering all 75 VFD & PG Card models
 * - Spindle Motors: 6 SZGH Flange Series cards covering all 81 Spindle Motor + Driver + Resistor sets
 *
 * Pricing: PL2 Sea Retail Price (PKR) from SZGH_KH_Enterprises_Master_Sales_Ledger_Universal_v10_FullSync_Inverters.xlsx.
 * Photos: Single watermarked front-view static asset per item under public/products/<slug>/ (never Base64).
 */
export const NEW_CATALOG_LISTINGS: ProductItem[] = [
  {
    "id": "series-vfd-tetranca-t600",
    "title": "TETRANCA T600 High-Performance Vector VFD Series (0.4 kW – 220 kW)",
    "modelNumber": "T600-2S0.4B",
    "baseModelNumber": "TETRANCA T600 Series",
    "seriesClubName": "TETRANCA T600 Series",
    "seriesVariants": [
      {
        "id": "prod-vfd-inv001-t600-2s0-4b",
        "modelButtonLabel": "T600-2S0.4B (0.4 kW)",
        "modelNumber": "T600-2S0.4B",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-2S0.4B)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV001"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.4 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.3 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 33088,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv002-t600-2s0-75b",
        "modelButtonLabel": "T600-2S0.75B (0.75 kW)",
        "modelNumber": "T600-2S0.75B",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-2S0.75B)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 1-Ph 220V | 0.75 kW | 4 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV002"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "4 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 34357,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv003-t600-2s1-5b",
        "modelButtonLabel": "T600-2S1.5B (1.5 kW)",
        "modelNumber": "T600-2S1.5B",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-2S1.5B)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 1-Ph 220V | 1.5 kW | 7 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV003"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "7 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 34881,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv004-t600-2s2-2bc",
        "modelButtonLabel": "T600-2S2.2BC (2.2 kW)",
        "modelNumber": "T600-2S2.2BC",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-2S2.2BC)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 1-Ph 220V | 2.2 kW | 9.6 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV004"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "9.6 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 36880,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv005-t600-4t0-75g-1-5pb",
        "modelButtonLabel": "T600-4T0.75G/1.5PB (0.75/1.5 kW)",
        "modelNumber": "T600-4T0.75G/1.5PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T0.75G/1.5PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 0.75/1.5 kW | 2.1/3.8 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV005"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "0.75/1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.1/3.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 37617,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv006-t600-4t1-5g-2-2pb",
        "modelButtonLabel": "T600-4T1.5G/2.2PB (1.5/2.2 kW)",
        "modelNumber": "T600-4T1.5G/2.2PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T1.5G/2.2PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 1.5/2.2 kW | 3.8/5.1 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV006"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5/2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "3.8/5.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 39041,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv007-t600-4t2-2g-3-0pb",
        "modelButtonLabel": "T600-4T2.2G/3.0PB (2.2/3.0 kW)",
        "modelNumber": "T600-4T2.2G/3.0PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T2.2G/3.0PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 2.2/3.0 kW | 5.1/6.8 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV007"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2/3.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "5.1/6.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 40016,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv008-t600-4t3-0gb",
        "modelButtonLabel": "T600-4T3.0GB (3 kW)",
        "modelNumber": "T600-4T3.0GB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T3.0GB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 3 kW | 6.8 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV008"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "3 kW"
          },
          {
            "label": "Current / Braking",
            "value": "6.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 39612,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv009-t600-4t3-0g-4-0pb",
        "modelButtonLabel": "T600-4T3.0G/4.0PB (3.0/4.0 kW)",
        "modelNumber": "T600-4T3.0G/4.0PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T3.0G/4.0PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 3.0/4.0 kW | 6.8/9 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV009"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "3.0/4.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "6.8/9 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 62150,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv010-t600-4t4-0g-5-5pb",
        "modelButtonLabel": "T600-4T4.0G/5.5PB (4.0/5.5 kW)",
        "modelNumber": "T600-4T4.0G/5.5PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T4.0G/5.5PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 4.0/5.5 kW | 9.0/13 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV010"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "4.0/5.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "9.0/13 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 63125,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv011-t600-4t5-5g-7-5pb",
        "modelButtonLabel": "T600-4T5.5G/7.5PB (5.5/7.5 kW)",
        "modelNumber": "T600-4T5.5G/7.5PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T5.5G/7.5PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 5.5/7.5 kW | 13/17 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV011"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "5.5/7.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "13/17 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.5 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 68788,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv012-t600-4t7-5g-11pb",
        "modelButtonLabel": "T600-4T7.5G/11PB (7.5/11 kW)",
        "modelNumber": "T600-4T7.5G/11PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T7.5G/11PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 7.5/11 kW | 17/25 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 326*216*271 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV012"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "7.5/11 kW"
          },
          {
            "label": "Current / Braking",
            "value": "17/25 A"
          },
          {
            "label": "Packed Weight",
            "value": "3.7 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 75843,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv013-t600-4t11g-15pb",
        "modelButtonLabel": "T600-4T11G/15PB (11G/15P kW)",
        "modelNumber": "T600-4T11G/15PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T11G/15PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 11G/15P kW | 25/32 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 326*216*271 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV013"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "11G/15P kW"
          },
          {
            "label": "Current / Braking",
            "value": "25/32 A"
          },
          {
            "label": "Packed Weight",
            "value": "3.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 95147,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv014-t600-4t15g-18-5pb",
        "modelButtonLabel": "T600-4T15G/18.5PB (15/18.5 kW)",
        "modelNumber": "T600-4T15G/18.5PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T15G/18.5PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 15/18.5 kW | 32/37 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 373*285*285 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV014"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "15/18.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "32/37 A"
          },
          {
            "label": "Packed Weight",
            "value": "8.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 128777,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv015-t600-4t18-5g-22pb",
        "modelButtonLabel": "T600-4T18.5G/22PB (18.5/22 kW)",
        "modelNumber": "T600-4T18.5G/22PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T18.5G/22PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 18.5/22 kW | 37/45 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 373*285*285 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV015"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "18.5/22 kW"
          },
          {
            "label": "Current / Braking",
            "value": "37/45 A"
          },
          {
            "label": "Packed Weight",
            "value": "8.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 132246,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv016-t600-4t22g-30pb",
        "modelButtonLabel": "T600-4T22G/30PB (22/30 kW)",
        "modelNumber": "T600-4T22G/30PB",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T22G/30PB)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 22/30 kW | 45/60 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 433*310*310 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV016"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "22/30 kW"
          },
          {
            "label": "Current / Braking",
            "value": "45/60 A"
          },
          {
            "label": "Packed Weight",
            "value": "11.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 194800,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv017-t600-4t30g-37p",
        "modelButtonLabel": "T600-4T30G/37P (30/37 kW)",
        "modelNumber": "T600-4T30G/37P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T30G/37P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 30/37 kW | 60/75 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 501*390*328 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV017"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "30/37 kW"
          },
          {
            "label": "Current / Braking",
            "value": "60/75 A"
          },
          {
            "label": "Packed Weight",
            "value": "18.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 271579,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv018-t600-4t37g-45p",
        "modelButtonLabel": "T600-4T37G/45P (37/45 kW)",
        "modelNumber": "T600-4T37G/45P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T37G/45P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 37/45 kW | 75/91 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 501*390*328 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV018"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "37/45 kW"
          },
          {
            "label": "Current / Braking",
            "value": "75/91 A"
          },
          {
            "label": "Packed Weight",
            "value": "19.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 278914,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv019-t600-4t45g-55p",
        "modelButtonLabel": "T600-4T45G/55P (45/55 kW)",
        "modelNumber": "T600-4T45G/55P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T45G/55P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 45/55 kW | 91/112 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV019"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "45/55 kW"
          },
          {
            "label": "Current / Braking",
            "value": "91/112 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.05 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 382750,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv020-t600-4t55g-75p",
        "modelButtonLabel": "T600-4T55G/75P (55/75 kW)",
        "modelNumber": "T600-4T55G/75P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T55G/75P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 55/75 kW | 112/150 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV020"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "55/75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "112/150 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 412989,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv021-t600-4t75g-90p",
        "modelButtonLabel": "T600-4T75G/90P (75/90 kW)",
        "modelNumber": "T600-4T75G/90P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T75G/90P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 75/90 kW | 150/176 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV021"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "75/90 kW"
          },
          {
            "label": "Current / Braking",
            "value": "150/176 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.45 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 436792,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv022-t600-4t90g-110p",
        "modelButtonLabel": "T600-4T90G/110P (90/110 kW)",
        "modelNumber": "T600-4T90G/110P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T90G/110P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 90/110 kW | 176/210 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 715*495*435 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV022"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "90/110 kW"
          },
          {
            "label": "Current / Braking",
            "value": "176/210 A"
          },
          {
            "label": "Packed Weight",
            "value": "49 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 604776,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv023-t600-4t110g-132p",
        "modelButtonLabel": "T600-4T110G/132P (110/132 kW)",
        "modelNumber": "T600-4T110G/132P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T110G/132P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 110/132 kW | 210/253 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 715*495*435 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV023"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "110/132 kW"
          },
          {
            "label": "Current / Braking",
            "value": "210/253 A"
          },
          {
            "label": "Packed Weight",
            "value": "49 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 623523,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv024-t600-4t132g-160p",
        "modelButtonLabel": "T600-4T132G/160P (132/160 kW)",
        "modelNumber": "T600-4T132G/160P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T132G/160P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 132/160 kW | 253/304 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 790*605*580 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV024"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "132/160 kW"
          },
          {
            "label": "Current / Braking",
            "value": "253/304 A"
          },
          {
            "label": "Packed Weight",
            "value": "72.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 894124,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv025-t600-4t160g-200p",
        "modelButtonLabel": "T600-4T160G/200P (160/200 kW)",
        "modelNumber": "T600-4T160G/200P",
        "title": "TETRANCA T600 High-Performance Vector VFD (T600-4T160G/200P)",
        "description": "TETRANCA T600 High-Performance Vector VFD | 3-Ph 380V | 160/200 kW | 304/377 A | External Braking Optional | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 790*605*580 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
          "Encoder-free synchronous & asynchronous motor auto-tuning",
          "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV025"
          },
          {
            "label": "Series",
            "value": "TETRANCA T600 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "160/200 kW"
          },
          {
            "label": "Current / Braking",
            "value": "304/377 A"
          },
          {
            "label": "Packed Weight",
            "value": "72.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 987856,
        "images": [
          "/products/tetranca-t600/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T600 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "Frequency Inverter (VFD)",
    "price": 33088,
    "usdEstimate": 117,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-t600/front.jpg"
    ],
    "imageLabels": [
      "TETRANCA T600 Front View"
    ],
    "description": "TETRANCA T600 High-Performance Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | Built-in Braking Unit | V/F, SVC, FVC & Torque Ctrl (0-320Hz SVC / 0-3200Hz V/F) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
    "features": [
      "Supports V/F, Sensorless Vector (SVC), Closed-Loop Vector (FVC) & Torque Control",
      "Encoder-free synchronous & asynchronous motor auto-tuning",
      "0–320 Hz SVC / 0–3200 Hz V/F output frequency range",
      "7DI / 4DO / 2AI / 2AO / 2 Relay I/O, RS485 Modbus & PG Card ready"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INV001"
      },
      {
        "label": "Series",
        "value": "TETRANCA T600 Series"
      },
      {
        "label": "Power / Voltage",
        "value": "1-Ph 220V"
      },
      {
        "label": "Rating",
        "value": "0.4 kW"
      },
      {
        "label": "Current / Braking",
        "value": "2.3 A"
      },
      {
        "label": "Packed Weight",
        "value": "1.3 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-vfd-tetranca-h690",
    "title": "TETRANCA H690 Torque Control Vector VFD Series (0.4 kW – 220 kW)",
    "modelNumber": "H690-2S0.4B",
    "baseModelNumber": "TETRANCA H690 Series",
    "seriesClubName": "TETRANCA H690 Series",
    "seriesVariants": [
      {
        "id": "prod-vfd-inv049-h690-2s0-4b",
        "modelButtonLabel": "H690-2S0.4B (0.4 kW)",
        "modelNumber": "H690-2S0.4B",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-2S0.4B)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV049"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.4 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.3 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 36163,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv050-h690-2s0-75b",
        "modelButtonLabel": "H690-2S0.75B (0.75 kW)",
        "modelNumber": "H690-2S0.75B",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-2S0.75B)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 1-Ph 220V | 0.75 kW | 4 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV050"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "4 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 37581,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv051-h690-2s1-5b",
        "modelButtonLabel": "H690-2S1.5B (1.5 kW)",
        "modelNumber": "H690-2S1.5B",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-2S1.5B)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 1-Ph 220V | 1.5 kW | 7 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV051"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "7 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 38106,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv052-h690-2s2-2bc",
        "modelButtonLabel": "H690-2S2.2BC (2.2 kW)",
        "modelNumber": "H690-2S2.2BC",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-2S2.2BC)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 1-Ph 220V | 2.2 kW | 9.6 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV052"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "9.6 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 40179,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv053-h690-4t0-75g-1-5pb",
        "modelButtonLabel": "H690-4T0.75G/1.5PB (0.75/1.5 kW)",
        "modelNumber": "H690-4T0.75G/1.5PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T0.75G/1.5PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 0.75/1.5 kW | 2.1/3.8 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV053"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "0.75/1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.1/3.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 41066,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv054-h690-4t1-5g-2-2pb",
        "modelButtonLabel": "H690-4T1.5G/2.2PB (1.5/2.2 kW)",
        "modelNumber": "H690-4T1.5G/2.2PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T1.5G/2.2PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 1.5/2.2 kW | 3.8/5.1 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV054"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5/2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "3.8/5.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 42641,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv055-h690-4t2-2g-3-0pb",
        "modelButtonLabel": "H690-4T2.2G/3.0PB (2.2/3.0 kW)",
        "modelNumber": "H690-4T2.2G/3.0PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T2.2G/3.0PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 2.2/3.0 kW | 5.1/6.8 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV055"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2/3.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "5.1/6.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 43616,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv056-h690-4t3-0gb",
        "modelButtonLabel": "H690-4T3.0GB (3 kW)",
        "modelNumber": "H690-4T3.0GB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T3.0GB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 3 kW | 6.8 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV056"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "3 kW"
          },
          {
            "label": "Current / Braking",
            "value": "6.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "1.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 43361,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv057-h690-4t3-0g-4-0pb",
        "modelButtonLabel": "H690-4T3.0G/4.0PB (3.0/4.0 kW)",
        "modelNumber": "H690-4T3.0G/4.0PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T3.0G/4.0PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 3.0/4.0 kW | 6.8/9 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV057"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "3.0/4.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "6.8/9 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 67999,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv058-h690-4t4-0g-5-5pb",
        "modelButtonLabel": "H690-4T4.0G/5.5PB (4.0/5.5 kW)",
        "modelNumber": "H690-4T4.0G/5.5PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T4.0G/5.5PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 4.0/5.5 kW | 9.0/13 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV058"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "4.0/5.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "9.0/13 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 66049,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv059-h690-4t5-5g-7-5pb",
        "modelButtonLabel": "H690-4T5.5G/7.5PB (5.5/7.5 kW)",
        "modelNumber": "H690-4T5.5G/7.5PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T5.5G/7.5PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 5.5/7.5 kW | 13/17 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 261*175*240 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV059"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "5.5/7.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "13/17 A"
          },
          {
            "label": "Packed Weight",
            "value": "2.5 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 72012,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv060-h690-4t7-5g-11pb",
        "modelButtonLabel": "H690-4T7.5G/11PB (7.5/11 kW)",
        "modelNumber": "H690-4T7.5G/11PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T7.5G/11PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 7.5/11 kW | 17/25 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 326*216*271 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV060"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "7.5/11 kW"
          },
          {
            "label": "Current / Braking",
            "value": "17/25 A"
          },
          {
            "label": "Packed Weight",
            "value": "3.7 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 79368,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv061-h690-4t11g-15pb",
        "modelButtonLabel": "H690-4T11G/15PB (11G/15P kW)",
        "modelNumber": "H690-4T11G/15PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T11G/15PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 11G/15P kW | 25/32 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 326*216*271 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV061"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "11G/15P kW"
          },
          {
            "label": "Current / Braking",
            "value": "25/32 A"
          },
          {
            "label": "Packed Weight",
            "value": "3.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 99571,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv062-h690-4t15g-18-5pb",
        "modelButtonLabel": "H690-4T15G/18.5PB (15/18.5 kW)",
        "modelNumber": "H690-4T15G/18.5PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T15G/18.5PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 15/18.5 kW | 32/37 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 373*285*285 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV062"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "15/18.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "32/37 A"
          },
          {
            "label": "Packed Weight",
            "value": "8.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 134476,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv063-h690-4t18-5g-22pb",
        "modelButtonLabel": "H690-4T18.5G/22PB (18.5/22 kW)",
        "modelNumber": "H690-4T18.5G/22PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T18.5G/22PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 18.5/22 kW | 37/45 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 373*285*285 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV063"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "18.5/22 kW"
          },
          {
            "label": "Current / Braking",
            "value": "37/45 A"
          },
          {
            "label": "Packed Weight",
            "value": "8.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 138169,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv064-h690-4t22g-30pb",
        "modelButtonLabel": "H690-4T22G/30PB (22/30 kW)",
        "modelNumber": "H690-4T22G/30PB",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T22G/30PB)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 22/30 kW | 45/60 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 433*310*310 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV064"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "22/30 kW"
          },
          {
            "label": "Current / Braking",
            "value": "45/60 A"
          },
          {
            "label": "Packed Weight",
            "value": "11.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 203648,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv065-h690-4t30g-37p",
        "modelButtonLabel": "H690-4T30G/37P (30/37 kW)",
        "modelNumber": "H690-4T30G/37P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T30G/37P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 30/37 kW | 60/75 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 501*390*328 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV065"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "30/37 kW"
          },
          {
            "label": "Current / Braking",
            "value": "60/75 A"
          },
          {
            "label": "Packed Weight",
            "value": "18.25 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 271579,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv066-h690-4t37g-45p",
        "modelButtonLabel": "H690-4T37G/45P (37/45 kW)",
        "modelNumber": "H690-4T37G/45P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T37G/45P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 37/45 kW | 75/91 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 501*390*328 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV066"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "37/45 kW"
          },
          {
            "label": "Current / Braking",
            "value": "75/91 A"
          },
          {
            "label": "Packed Weight",
            "value": "19.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 278914,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv067-h690-4t45g-55p",
        "modelButtonLabel": "H690-4T45G/55P (45/55 kW)",
        "modelNumber": "H690-4T45G/55P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T45G/55P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 45/55 kW | 91/112 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV067"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "45/55 kW"
          },
          {
            "label": "Current / Braking",
            "value": "91/112 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.05 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 382750,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv068-h690-4t55g-75p",
        "modelButtonLabel": "H690-4T55G/75P (55/75 kW)",
        "modelNumber": "H690-4T55G/75P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T55G/75P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 55/75 kW | 112/150 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV068"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "55/75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "112/150 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.2 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 412989,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv069-h690-4t75g-90p",
        "modelButtonLabel": "H690-4T75G/90P (75/90 kW)",
        "modelNumber": "H690-4T75G/90P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T75G/90P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 75/90 kW | 150/176 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 647*421*370 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV069"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "75/90 kW"
          },
          {
            "label": "Current / Braking",
            "value": "150/176 A"
          },
          {
            "label": "Packed Weight",
            "value": "26.45 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 436792,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv070-h690-4t90g-110p",
        "modelButtonLabel": "H690-4T90G/110P (90/110 kW)",
        "modelNumber": "H690-4T90G/110P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T90G/110P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 90/110 kW | 176/210 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 715*495*435 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV070"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "90/110 kW"
          },
          {
            "label": "Current / Braking",
            "value": "176/210 A"
          },
          {
            "label": "Packed Weight",
            "value": "49 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 604776,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv071-h690-4t110g-132p",
        "modelButtonLabel": "H690-4T110G/132P (110/132 kW)",
        "modelNumber": "H690-4T110G/132P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T110G/132P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 110/132 kW | 210/253 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 715*495*435 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV071"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "110/132 kW"
          },
          {
            "label": "Current / Braking",
            "value": "210/253 A"
          },
          {
            "label": "Packed Weight",
            "value": "49 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 623523,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv072-h690-4t132g-160p",
        "modelButtonLabel": "H690-4T132G/160P (132/160 kW)",
        "modelNumber": "H690-4T132G/160P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T132G/160P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 132/160 kW | 253/304 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 790*605*580 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV072"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "132/160 kW"
          },
          {
            "label": "Current / Braking",
            "value": "253/304 A"
          },
          {
            "label": "Packed Weight",
            "value": "72.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 894124,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv073-h690-4t160g-200p",
        "modelButtonLabel": "H690-4T160G/200P (160/200 kW)",
        "modelNumber": "H690-4T160G/200P",
        "title": "TETRANCA H690 Torque Control Vector VFD (H690-4T160G/200P)",
        "description": "TETRANCA H690 Torque Control Vector VFD | 3-Ph 380V | 160/200 kW | 304/377 A | External Braking Optional | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 790*605*580 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
          "Built-in braking unit with fast dynamic torque response",
          "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
          "PG encoder card ready for closed-loop speed & torque regulation"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV073"
          },
          {
            "label": "Series",
            "value": "TETRANCA H690 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "160/200 kW"
          },
          {
            "label": "Current / Braking",
            "value": "304/377 A"
          },
          {
            "label": "Packed Weight",
            "value": "72.4 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 987856,
        "images": [
          "/products/tetranca-h690/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA H690 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "Frequency Inverter (VFD)",
    "price": 36163,
    "usdEstimate": 128,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-h690/front.jpg"
    ],
    "imageLabels": [
      "TETRANCA H690 Front View"
    ],
    "description": "TETRANCA H690 Torque Control Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | Built-in Braking Unit | High-Precision Torque & Vector Ctrl (Cable/Film/Paper/Steel Belt) | 7DI/4DO/2AI/2AO/2Relay, RS485 Modbus, PG Card Ready | Box 239*150*197 mm",
    "features": [
      "High-precision tension & torque vector control for cable, film, paper & steel belt lines",
      "Built-in braking unit with fast dynamic torque response",
      "7DI / 4DO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus communication",
      "PG encoder card ready for closed-loop speed & torque regulation"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INV049"
      },
      {
        "label": "Series",
        "value": "TETRANCA H690 Series"
      },
      {
        "label": "Power / Voltage",
        "value": "1-Ph 220V"
      },
      {
        "label": "Rating",
        "value": "0.4 kW"
      },
      {
        "label": "Current / Braking",
        "value": "2.3 A"
      },
      {
        "label": "Packed Weight",
        "value": "1.3 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-vfd-tetranca-t580",
    "title": "TETRANCA T580 Premium Multi-Functional Vector VFD Series (1.5 kW – 45 kW)",
    "modelNumber": "T580-4T1.5G/2.2PB",
    "baseModelNumber": "TETRANCA T580 Series",
    "seriesClubName": "TETRANCA T580 Series",
    "seriesVariants": [
      {
        "id": "prod-vfd-inv026-t580-4t1-5g-2-2pb",
        "modelButtonLabel": "T580-4T1.5G/2.2PB (1.5/2.2 kW)",
        "modelNumber": "T580-4T1.5G/2.2PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T1.5G/2.2PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 1.5/2.2 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 259*134*202 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV026"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5/2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "1.69 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 39498,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv027-t580-4t2-2g-4-0pb",
        "modelButtonLabel": "T580-4T2.2G/4.0PB (2.2/4.0 kW)",
        "modelNumber": "T580-4T2.2G/4.0PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T2.2G/4.0PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 2.2/4.0 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 259*134*202 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV027"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2/4.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "1.69 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 40998,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv028-t580-4t4-0g-5-5pb",
        "modelButtonLabel": "T580-4T4.0G/5.5PB (4.0/5.5 kW)",
        "modelNumber": "T580-4T4.0G/5.5PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T4.0G/5.5PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 4.0/5.5 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 259*134*202 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV028"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "4.0/5.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "1.69 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 46247,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv029-t580-4t5-5g-7-5pb",
        "modelButtonLabel": "T580-4T5.5G/7.5PB (5.5/7.5 kW)",
        "modelNumber": "T580-4T5.5G/7.5PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T5.5G/7.5PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 5.5/7.5 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 287*149*222 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV029"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "5.5/7.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "2.6 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 59728,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv030-t580-4t7-5g-11pb",
        "modelButtonLabel": "T580-4T7.5G/11PB (7.5/11 kW)",
        "modelNumber": "T580-4T7.5G/11PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T7.5G/11PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 7.5/11 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 287*149*222 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV030"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "7.5/11 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "2.6 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 61227,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv031-t580-4t11g-15pb",
        "modelButtonLabel": "T580-4T11G/15PB (11/15.0 kW)",
        "modelNumber": "T580-4T11G/15PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T11G/15PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 11/15.0 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 334*189*232 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV031"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "11/15.0 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "4.22 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 81115,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv032-t580-4t15g-18-5pb",
        "modelButtonLabel": "T580-4T15G/18.5PB (15/18.5 kW)",
        "modelNumber": "T580-4T15G/18.5PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T15G/18.5PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 15/18.5 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 334*189*232 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV032"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "15/18.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "4.22 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 93113,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv033-t580-4t18-5g-22pb",
        "modelButtonLabel": "T580-4T18.5G/22PB (18.5/22 kW)",
        "modelNumber": "T580-4T18.5G/22PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T18.5G/22PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 18.5/22 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 394*227*263 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV033"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "18.5/22 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "6.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 116000,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv034-t580-4t22g-30pb",
        "modelButtonLabel": "T580-4T22G/30PB (22/30 kW)",
        "modelNumber": "T580-4T22G/30PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T22G/30PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 22/30 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 394*227*263 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV034"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "22/30 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          },
          {
            "label": "Packed Weight",
            "value": "6.3 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 129497,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv035-t580-4t30g-37pb",
        "modelButtonLabel": "T580-4T30G/37PB (30/37 kW)",
        "modelNumber": "T580-4T30G/37PB",
        "title": "TETRANCA T580 Premium Multi-Functional Vector VFD (T580-4T30G/37PB)",
        "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 30/37 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Catalog Dim 442x166.5x280 mm (Net 13.15kg, Gross Wt Pending)",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
          "Dual-display removable keypad, IP21 modular cooling duct design",
          "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
          "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV035"
          },
          {
            "label": "Series",
            "value": "TETRANCA T580 Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "30/37 kW"
          },
          {
            "label": "Current / Braking",
            "value": "Built-in Braking Unit"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 170218,
        "images": [
          "/products/tetranca-t580/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T580 Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "Frequency Inverter (VFD)",
    "price": 39498,
    "usdEstimate": 140,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-t580/front.jpg"
    ],
    "imageLabels": [
      "TETRANCA T580 Front View"
    ],
    "description": "TETRANCA T580 Premium Multi-Functional Vector VFD | 3-Ph 380V | 1.5/2.2 kW | Built-in Braking Unit | VVVF, SLVC & FOCPG Torque Ctrl (0-5000Hz, Dual-Display, IP21) | 5DI(1HDI)/1HDO/2AI/2AO/2Relay, RS485 Modbus (Opt. EtherCAT/Profinet) | Box 259*134*202 mm",
    "features": [
      "VVVF, SLVC & FOCPG closed-loop vector & torque control up to 5000 Hz",
      "Dual-display removable keypad, IP21 modular cooling duct design",
      "5DI (1 HDI) / 1 HDO / 2AI / 2AO / 2 Relay I/O with RS485 Modbus",
      "Optional EtherCAT, Profinet & Modbus TCP industrial bus expansion"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INV026"
      },
      {
        "label": "Series",
        "value": "TETRANCA T580 Series"
      },
      {
        "label": "Power / Voltage",
        "value": "3-Ph 380V"
      },
      {
        "label": "Rating",
        "value": "1.5/2.2 kW"
      },
      {
        "label": "Current / Braking",
        "value": "Built-in Braking Unit"
      },
      {
        "label": "Packed Weight",
        "value": "1.69 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-vfd-tetranca-t200-t210",
    "title": "TETRANCA T200 & T210 Mini Vector VFD Series (0.4 kW – 2.2 kW, RS485 Modbus)",
    "modelNumber": "T200-2S0.4",
    "baseModelNumber": "TETRANCA T200 / T210 Mini Series",
    "seriesClubName": "TETRANCA T200 / T210 Mini Series",
    "seriesVariants": [
      {
        "id": "prod-vfd-inv040-t200-2s0-4",
        "modelButtonLabel": "T200-2S0.4 (0.4 kW)",
        "modelNumber": "T200-2S0.4",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-2S0.4)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV040"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.4 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.3 A"
          },
          {
            "label": "Packed Weight",
            "value": "0.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 24344,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv041-t200-2s0-75",
        "modelButtonLabel": "T200-2S0.75 (0.75 kW)",
        "modelNumber": "T200-2S0.75",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-2S0.75)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 1-Ph 220V | 0.75 kW | 4 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV041"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "4 A"
          },
          {
            "label": "Packed Weight",
            "value": "0.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 25094,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv042-t200-2s1-5",
        "modelButtonLabel": "T200-2S1.5 (1.5 kW)",
        "modelNumber": "T200-2S1.5",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-2S1.5)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 1-Ph 220V | 1.5 kW | 7 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV042"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "7 A"
          },
          {
            "label": "Packed Weight",
            "value": "0.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 26144,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv043-t200-4t0-75",
        "modelButtonLabel": "T200-4T0.75 (0.75 kW)",
        "modelNumber": "T200-4T0.75",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-4T0.75)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 3-Ph 380V | 0.75 kW | 2.1 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV043"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 28250,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv044-t200-4t1-5",
        "modelButtonLabel": "T200-4T1.5 (1.5 kW)",
        "modelNumber": "T200-4T1.5",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-4T1.5)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 3-Ph 380V | 1.5 kW | 3.8 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV044"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "3.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 28625,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv045-t200-4t2-2",
        "modelButtonLabel": "T200-4T2.2 (2.2 kW)",
        "modelNumber": "T200-4T2.2",
        "title": "TETRANCA T200 Economical Mini Vector VFD (T200-4T2.2)",
        "description": "TETRANCA T200 Economical Mini Vector VFD | 3-Ph 380V | 2.2 kW | 5.1 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV045"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "5.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 29675,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv046-t210-4t0-75b",
        "modelButtonLabel": "T210-4T0.75B (0.75 kW)",
        "modelNumber": "T210-4T0.75B",
        "title": "TETRANCA T210 Economical Mini VFD w/ Braking (T210-4T0.75B)",
        "description": "TETRANCA T210 Economical Mini VFD w/ Braking | 3-Ph 380V | 0.75 kW | 2.1 A | Built-in Braking Unit | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV046"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "2.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 30725,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv047-t210-4t1-5b",
        "modelButtonLabel": "T210-4T1.5B (1.5 kW)",
        "modelNumber": "T210-4T1.5B",
        "title": "TETRANCA T210 Economical Mini VFD w/ Braking (T210-4T1.5B)",
        "description": "TETRANCA T210 Economical Mini VFD w/ Braking | 3-Ph 380V | 1.5 kW | 3.8 A | Built-in Braking Unit | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV047"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "3.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 32449,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv048-t210-4t2-2b",
        "modelButtonLabel": "T210-4T2.2B (2.2 kW)",
        "modelNumber": "T210-4T2.2B",
        "title": "TETRANCA T210 Economical Mini VFD w/ Braking (T210-4T2.2B)",
        "description": "TETRANCA T210 Economical Mini VFD w/ Braking | 3-Ph 380V | 2.2 kW | 5.1 A | Built-in Braking Unit | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
          "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
          "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
          "T210 models include built-in dynamic braking unit for rapid deceleration"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV048"
          },
          {
            "label": "Series",
            "value": "TETRANCA T200 / T210 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "5.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 33499,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T200/T210 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "Frequency Inverter (VFD)",
    "price": 24344,
    "usdEstimate": 86,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-t100-t200-t210/front.jpg"
    ],
    "imageLabels": [
      "TETRANCA T200/T210 Mini VFD Front View"
    ],
    "description": "TETRANCA T200 Economical Mini Vector VFD | 1-Ph 220V | 0.4 kW | 2.3 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, Ext Panel) | 4DI/1AI/1AO/1Relay, RS485 Modbus | Box 194*116*173 mm",
    "features": [
      "Compact DIN/panel-mount mini vector VFD for OEM machinery & light industrial drives",
      "Quantized V/F & sensorless vector control (0–320 Hz) with built-in PID & multi-speed",
      "4DI / 1AI / 1AO / 1 Relay terminals with RS485 Modbus & external keypad support",
      "T210 models include built-in dynamic braking unit for rapid deceleration"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INV040"
      },
      {
        "label": "Series",
        "value": "TETRANCA T200 / T210 Mini Series"
      },
      {
        "label": "Power / Voltage",
        "value": "1-Ph 220V"
      },
      {
        "label": "Rating",
        "value": "0.4 kW"
      },
      {
        "label": "Current / Braking",
        "value": "2.3 A"
      },
      {
        "label": "Packed Weight",
        "value": "0.95 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-vfd-tetranca-t100",
    "title": "TETRANCA T100 Economical Mini VFD Series (0.75 kW – 2.2 kW)",
    "modelNumber": "T100-2S0.75",
    "baseModelNumber": "TETRANCA T100 Mini Series",
    "seriesClubName": "TETRANCA T100 Mini Series",
    "seriesVariants": [
      {
        "id": "prod-vfd-inv036-t100-2s0-75",
        "modelButtonLabel": "T100-2S0.75 (0.75 kW)",
        "modelNumber": "T100-2S0.75",
        "title": "TETRANCA T100 Economical Mini VFD (T100-2S0.75)",
        "description": "TETRANCA T100 Economical Mini VFD | 1-Ph 220V | 0.75 kW | 4 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, No Modbus/Ext Panel) | 4DI/1AI/1AO/1Relay | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Ultra-compact economical standalone mini VFD for conveyors, fans & small machines",
          "Quantized V/F control (0–320 Hz) with built-in PID & multi-speed logic",
          "Front LED display keypad with integrated rotary speed potentiometer",
          "4DI / 1AI / 1AO / 1 Relay industrial control terminals"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV036"
          },
          {
            "label": "Series",
            "value": "TETRANCA T100 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "0.75 kW"
          },
          {
            "label": "Current / Braking",
            "value": "4 A"
          },
          {
            "label": "Packed Weight",
            "value": "0.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 23594,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T100 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv037-t100-2s1-5",
        "modelButtonLabel": "T100-2S1.5 (1.5 kW)",
        "modelNumber": "T100-2S1.5",
        "title": "TETRANCA T100 Economical Mini VFD (T100-2S1.5)",
        "description": "TETRANCA T100 Economical Mini VFD | 1-Ph 220V | 1.5 kW | 7 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, No Modbus/Ext Panel) | 4DI/1AI/1AO/1Relay | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Ultra-compact economical standalone mini VFD for conveyors, fans & small machines",
          "Quantized V/F control (0–320 Hz) with built-in PID & multi-speed logic",
          "Front LED display keypad with integrated rotary speed potentiometer",
          "4DI / 1AI / 1AO / 1 Relay industrial control terminals"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV037"
          },
          {
            "label": "Series",
            "value": "TETRANCA T100 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "1-Ph 220V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "7 A"
          },
          {
            "label": "Packed Weight",
            "value": "0.95 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 25019,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T100 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "1-Ph 220V"
      },
      {
        "id": "prod-vfd-inv038-t100-4t1-5",
        "modelButtonLabel": "T100-4T1.5 (1.5 kW)",
        "modelNumber": "T100-4T1.5",
        "title": "TETRANCA T100 Economical Mini VFD (T100-4T1.5)",
        "description": "TETRANCA T100 Economical Mini VFD | 3-Ph 380V | 1.5 kW | 3.8 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, No Modbus/Ext Panel) | 4DI/1AI/1AO/1Relay | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Ultra-compact economical standalone mini VFD for conveyors, fans & small machines",
          "Quantized V/F control (0–320 Hz) with built-in PID & multi-speed logic",
          "Front LED display keypad with integrated rotary speed potentiometer",
          "4DI / 1AI / 1AO / 1 Relay industrial control terminals"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV038"
          },
          {
            "label": "Series",
            "value": "TETRANCA T100 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "1.5 kW"
          },
          {
            "label": "Current / Braking",
            "value": "3.8 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 27725,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T100 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      },
      {
        "id": "prod-vfd-inv039-t100-4t2-2",
        "modelButtonLabel": "T100-4T2.2 (2.2 kW)",
        "modelNumber": "T100-4T2.2",
        "title": "TETRANCA T100 Economical Mini VFD (T100-4T2.2)",
        "description": "TETRANCA T100 Economical Mini VFD | 3-Ph 380V | 2.2 kW | 5.1 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, No Modbus/Ext Panel) | 4DI/1AI/1AO/1Relay | Box 194*116*173 mm",
        "subcategory": "Frequency Inverter (VFD)",
        "features": [
          "Ultra-compact economical standalone mini VFD for conveyors, fans & small machines",
          "Quantized V/F control (0–320 Hz) with built-in PID & multi-speed logic",
          "Front LED display keypad with integrated rotary speed potentiometer",
          "4DI / 1AI / 1AO / 1 Relay industrial control terminals"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INV039"
          },
          {
            "label": "Series",
            "value": "TETRANCA T100 Mini Series"
          },
          {
            "label": "Power / Voltage",
            "value": "3-Ph 380V"
          },
          {
            "label": "Rating",
            "value": "2.2 kW"
          },
          {
            "label": "Current / Braking",
            "value": "5.1 A"
          },
          {
            "label": "Packed Weight",
            "value": "1 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 28625,
        "images": [
          "/products/tetranca-t100-t200-t210/front.jpg"
        ],
        "imageLabels": [
          "TETRANCA T100 Mini VFD Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "3-Ph 380V"
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "Frequency Inverter (VFD)",
    "price": 23594,
    "usdEstimate": 84,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-t100-t200-t210/front.jpg"
    ],
    "imageLabels": [
      "TETRANCA T100 Mini VFD Front View"
    ],
    "description": "TETRANCA T100 Economical Mini VFD | 1-Ph 220V | 0.75 kW | 4 A | External Braking Optional | Quantized V/F Ctrl (0-320Hz, PID, Multi-Speed, No Modbus/Ext Panel) | 4DI/1AI/1AO/1Relay | Box 194*116*173 mm",
    "features": [
      "Ultra-compact economical standalone mini VFD for conveyors, fans & small machines",
      "Quantized V/F control (0–320 Hz) with built-in PID & multi-speed logic",
      "Front LED display keypad with integrated rotary speed potentiometer",
      "4DI / 1AI / 1AO / 1 Relay industrial control terminals"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INV036"
      },
      {
        "label": "Series",
        "value": "TETRANCA T100 Mini Series"
      },
      {
        "label": "Power / Voltage",
        "value": "1-Ph 220V"
      },
      {
        "label": "Rating",
        "value": "0.75 kW"
      },
      {
        "label": "Current / Braking",
        "value": "4 A"
      },
      {
        "label": "Packed Weight",
        "value": "0.95 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-vfd-tetranca-pg-cards",
    "title": "TETRANCA VFD Closed-Loop PG Encoder Expansion Cards (PG6 / PG7 / Resolver)",
    "modelNumber": "PG Card Incremental For Indexing",
    "baseModelNumber": "TETRANCA PG Cards",
    "seriesClubName": "TETRANCA PG Cards",
    "seriesVariants": [
      {
        "id": "prod-vfd-invpg001-pg-card-incremental-for-indexing",
        "modelButtonLabel": "Incremental For Indexing",
        "modelNumber": "PG Card Incremental For Indexing",
        "title": "Incremental ABZ Encoder Expansion Card (T600-PG6/PG7: Open-Collector 100kHz 15V or Differential 500kHz 5V, Closed-Loop Vector Indexing) (PG Card Incremental For Indexing)",
        "description": "Incremental ABZ Encoder Expansion Card (T600-PG6/PG7: Open-Collector 100kHz 15V or Differential 500kHz 5V, Closed-Loop Vector Indexing)",
        "subcategory": "VFD PG Encoder Card",
        "features": [
          "Plug-in closed-loop encoder feedback card for TETRANCA T600 / T580 / H690 VFDs",
          "Enables high-precision closed-loop vector (FVC) speed, torque & spindle indexing control",
          "Industrial optically isolated signal interface with screw terminal block",
          "Direct plug-and-play installation inside VFD control bay"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INVPG001"
          },
          {
            "label": "Series",
            "value": "TETRANCA PG Cards"
          },
          {
            "label": "Packed Weight",
            "value": "0.5 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 15662,
        "images": [
          "/products/tetranca-pg-card/pg6.jpg"
        ],
        "imageLabels": [
          "TETRANCA PG Encoder Card Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false
      },
      {
        "id": "prod-vfd-invpg002-pg-card-with-rotary-converter",
        "modelButtonLabel": "With Rotary Converter",
        "modelNumber": "PG Card With Rotary Converter",
        "title": "Resolver / Rotary Transformer PG Expansion Card (Closed-Loop Vector & Torque Feedback for T600/T580/H690 VFDs) (PG Card With Rotary Converter)",
        "description": "Resolver / Rotary Transformer PG Expansion Card (Closed-Loop Vector & Torque Feedback for T600/T580/H690 VFDs)",
        "subcategory": "VFD PG Encoder Card",
        "features": [
          "Plug-in closed-loop encoder feedback card for TETRANCA T600 / T580 / H690 VFDs",
          "Enables high-precision closed-loop vector (FVC) speed, torque & spindle indexing control",
          "Industrial optically isolated signal interface with screw terminal block",
          "Direct plug-and-play installation inside VFD control bay"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "INVPG002"
          },
          {
            "label": "Series",
            "value": "TETRANCA PG Cards"
          },
          {
            "label": "Packed Weight",
            "value": "0.5 kg"
          }
        ],
        "compatibility": [
          "CNC Spindle & Industrial AC Induction Motors",
          "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
          "Industrial Conveyors, Pumps, Extruders & Machine Tools"
        ],
        "price": 17312,
        "images": [
          "/products/tetranca-pg-card/pg7.jpg"
        ],
        "imageLabels": [
          "TETRANCA PG Encoder Card Front View"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false
      }
    ],
    "category": "Invertors/VFD's",
    "subcategory": "VFD PG Encoder Card",
    "price": 15662,
    "usdEstimate": 56,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official KH Enterprises Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/tetranca-pg-card/pg6.jpg"
    ],
    "imageLabels": [
      "TETRANCA PG Encoder Card Front View"
    ],
    "description": "Incremental ABZ Encoder Expansion Card (T600-PG6/PG7: Open-Collector 100kHz 15V or Differential 500kHz 5V, Closed-Loop Vector Indexing)",
    "features": [
      "Plug-in closed-loop encoder feedback card for TETRANCA T600 / T580 / H690 VFDs",
      "Enables high-precision closed-loop vector (FVC) speed, torque & spindle indexing control",
      "Industrial optically isolated signal interface with screw terminal block",
      "Direct plug-and-play installation inside VFD control bay"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "INVPG001"
      },
      {
        "label": "Series",
        "value": "TETRANCA PG Cards"
      },
      {
        "label": "Packed Weight",
        "value": "0.5 kg"
      }
    ],
    "compatibility": [
      "CNC Spindle & Industrial AC Induction Motors",
      "SZGH CNC Controllers (0–10V Analog & RS485 Modbus)",
      "Industrial Conveyors, Pumps, Extruders & Machine Tools"
    ]
  },
  {
    "id": "series-spindle-szgh08",
    "title": "SZGH08 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (1.5 kW)",
    "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B5) + SZGH-S4T1P5 (380V)",
    "baseModelNumber": "SZGH08 Spindle Series",
    "seriesClubName": "SZGH08 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0001",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B5)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B5) + SZGH-S4T1P5 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T1P5 (380V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05001.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B5) motor + SZGH-S4T1P5 (380V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0001"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T1P5 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "37.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 324108,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0002",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B3)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B3) + SZGH-S4T1P5 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T1P5 (380V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03001.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B3) motor + SZGH-S4T1P5 (380V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0002"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T1P5 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "40.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 328011,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0003",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B35)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B35) + SZGH-S4T1P5 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T1P5 (380V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35001.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B35) motor + SZGH-S4T1P5 (380V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0003"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T1P5 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "40.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 328011,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0004",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B5)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B5) + SZGH-S2T1P5 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T1P5 (220V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05002.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B5) motor + SZGH-S2T1P5 (220V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0004"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T1P5 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "37.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 345056,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0005",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B3)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B3) + SZGH-S2T1P5 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T1P5 (220V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03002.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B3) motor + SZGH-S2T1P5 (220V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0005"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T1P5 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "40.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 357055,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0006",
        "modelButtonLabel": "SZGH08-1-14-1.5/3.7-4-1500(B35)",
        "modelNumber": "SZGH08-1-14-1.5/3.7-4-1500(B35) + SZGH-S2T1P5 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T1P5 (220V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35002.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B35) motor + SZGH-S2T1P5 (220V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0006"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH08-1-14-1.5/3.7-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T1P5 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "40.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 366715,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 324108,
    "usdEstimate": 1149,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH08-1-14-1.5/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T1P5 (380V)) + Braking Resistor (1000W/40Ω) set. 08 flange 1.5Kw,9.5NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05001.",
    "features": [
      "Complete factory-matched set: SZGH08-1-14-1.5/3.7-4-1500(B5) motor + SZGH-S4T1P5 (380V) driver + 1000W/40Ω braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0001"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH08-1-14-1.5/3.7-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T1P5 (380V)"
      },
      {
        "label": "Braking Resistor",
        "value": "1000W/40Ω"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "37.5 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  },
  {
    "id": "series-spindle-szgh09",
    "title": "SZGH09 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (2.2 kW – 3.7 kW)",
    "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B5) + SZGH-S4T2P2 (380V)",
    "baseModelNumber": "SZGH09 Spindle Series",
    "seriesClubName": "SZGH09 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0007",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B5)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B5) + SZGH-S4T2P2 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T2P2 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05003.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B5) motor + SZGH-S4T2P2 (380V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0007"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T2P2 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "39.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 319586,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0008",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B3)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B3) + SZGH-S4T2P2 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T2P2 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03003.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B3) motor + SZGH-S4T2P2 (380V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0008"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T2P2 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "42.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 322736,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0009",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B35)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B35) + SZGH-S4T2P2 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T2P2 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35003.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B35) motor + SZGH-S4T2P2 (380V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0009"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T2P2 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "39.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 333980,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0010",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B5)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B5) + SZGH-S2T2P2 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T2P2 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05004.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B5) motor + SZGH-S2T2P2 (220V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0010"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T2P2 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "39.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 326710,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0011",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B3)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B3) + SZGH-S2T2P2 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T2P2 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03004.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B3) motor + SZGH-S2T2P2 (220V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0011"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T2P2 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "42.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 330613,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0012",
        "modelButtonLabel": "SZGH09-1-14-2.2/3.7-4-1500(B35)",
        "modelNumber": "SZGH09-1-14-2.2/3.7-4-1500(B35) + SZGH-S2T2P2 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T2P2 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35004.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B35) motor + SZGH-S2T2P2 (220V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0012"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-1-14-2.2/3.7-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T2P2 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "42.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 330613,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0013",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B5)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B5) + SZGH-S4T3P7 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T3P7 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05005.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B5) motor + SZGH-S4T3P7 (380V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0013"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T3P7 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "63.8 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 371195,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0014",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B3)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B3) + SZGH-S4T3P7 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T3P7 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03005.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B3) motor + SZGH-S4T3P7 (380V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0014"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T3P7 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "67.1 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 375489,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0015",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B35)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B35) + SZGH-S4T3P7 (380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T3P7 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35005.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B35) motor + SZGH-S4T3P7 (380V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0015"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T3P7 (380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "67.1 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 375489,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0016",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B5)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B5) + SZGH-S2T3P7 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T3P7 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05006.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B5) motor + SZGH-S2T3P7 (220V) driver + 1000W/40Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0016"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T3P7 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "63.8 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 394238,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0017",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B3)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B3) + SZGH-S2T3P7 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T3P7 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03006.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B3) motor + SZGH-S2T3P7 (220V) driver + 1000W/40Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0017"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T3P7 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "67.1 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 398532,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0018",
        "modelButtonLabel": "SZGH09-2-24-3.7/5.5-4-1500(B35)",
        "modelNumber": "SZGH09-2-24-3.7/5.5-4-1500(B35) + SZGH-S2T3P7 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-2-24-3.7/5.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T3P7 (220V)) + Braking Resistor (1000W/40Ω) set. 09 flange 3.7Kw,24NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35006.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH09-2-24-3.7/5.5-4-1500(B35) motor + SZGH-S2T3P7 (220V) driver + 1000W/40Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0018"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH09-2-24-3.7/5.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T3P7 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1000W/40Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "67.1 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 398532,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 319586,
    "usdEstimate": 1133,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH09-1-14-2.2/3.7-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T2P2 (380V)) + Braking Resistor (1000W/40Ω) set. 09 flange 2.2Kw,14NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05003.",
    "features": [
      "Complete factory-matched set: SZGH09-1-14-2.2/3.7-4-1500(B5) motor + SZGH-S4T2P2 (380V) driver + 1000W/40Ω braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0007"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH09-1-14-2.2/3.7-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T2P2 (380V)"
      },
      {
        "label": "Braking Resistor",
        "value": "1000W/40Ω"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "39.5 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  },
  {
    "id": "series-spindle-szgh10",
    "title": "SZGH10 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (5.5 kW – 11 kW)",
    "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B5) + SZGH-S4T5P5 ( 380V)",
    "baseModelNumber": "SZGH10 Spindle Series",
    "seriesClubName": "SZGH10 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0019",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B5)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B5) + SZGH-S4T5P5 ( 380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T5P5 ( 380V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05007.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B5) motor + SZGH-S4T5P5 ( 380V) driver + 1500W/26Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0019"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T5P5 ( 380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 394498,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0020",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B3)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B3) + SZGH-S4T5P5 ( 380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T5P5 ( 380V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03007.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B3) motor + SZGH-S4T5P5 ( 380V) driver + 1500W/26Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0020"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T5P5 ( 380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 394498,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0021",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B35)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B35) + SZGH-S4T5P5 ( 380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T5P5 ( 380V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35007.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B35) motor + SZGH-S4T5P5 ( 380V) driver + 1500W/26Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0021"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T5P5 ( 380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 394498,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0022",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B5)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B5) + SZGH-S2T5P5(220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T5P5(220V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05008.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B5) motor + SZGH-S2T5P5(220V) driver + 1500W/26Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0022"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T5P5(220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 440524,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0023",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B3)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B3) + SZGH-S2T5P5(220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T5P5(220V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03008.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B3) motor + SZGH-S2T5P5(220V) driver + 1500W/26Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0023"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T5P5(220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 440524,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0024",
        "modelButtonLabel": "SZGH10-2-35-5.5/7.5-4-1500(B35)",
        "modelNumber": "SZGH10-2-35-5.5/7.5-4-1500(B35) + SZGH-S2T5P5(220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T5P5(220V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35008.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B35) motor + SZGH-S2T5P5(220V) driver + 1500W/26Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0024"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-2-35-5.5/7.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T5P5(220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "64 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 440524,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0025",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B5)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B5) + SZGH-S4T7P5(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T7P5(380V)) + Braking Resistor (1.5KW/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05009.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B5) motor + SZGH-S4T7P5(380V) driver + 1.5KW/26Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0025"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T7P5(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1.5KW/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 461256,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0026",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B3)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B3) + SZGH-S4T7P5(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T7P5(380V)) + Braking Resistor (1.5KW/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03009.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B3) motor + SZGH-S4T7P5(380V) driver + 1.5KW/26Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0026"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T7P5(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1.5KW/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 461256,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0027",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B35)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B35) + SZGH-S4T7P5(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T7P5(380V)) + Braking Resistor (1.5KW/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35009.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B35) motor + SZGH-S4T7P5(380V) driver + 1.5KW/26Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0027"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T7P5(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "1.5KW/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 461256,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0028",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B5)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B5) + SZGH-S2T7P5 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T7P5 (220V )) + Braking Resistor (1500W/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05010.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B5) motor + SZGH-S2T7P5 (220V ) driver + 1500W/26Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0028"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T7P5 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 501236,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0029",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B3)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B3) + SZGH-S2T7P5 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T7P5 (220V )) + Braking Resistor (1500W/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03010.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B3) motor + SZGH-S2T7P5 (220V ) driver + 1500W/26Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0029"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T7P5 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 501236,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0030",
        "modelButtonLabel": "SZGH10-3-48-7.5/11-4-1500(B35)",
        "modelNumber": "SZGH10-3-48-7.5/11-4-1500(B35) + SZGH-S2T7P5 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-3-48-7.5/11-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T7P5 (220V )) + Braking Resistor (1500W/26Ω) set. 7.5Kw,48NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35010.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-3-48-7.5/11-4-1500(B35) motor + SZGH-S2T7P5 (220V ) driver + 1500W/26Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0030"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-3-48-7.5/11-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T7P5 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "74 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 501236,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0031",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500(B5)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500(B5) + SZGH-S4T011(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T011(380V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05011.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500(B5) motor + SZGH-S4T011(380V) driver + 2500W/20Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0031"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T011(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 599411,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0032",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500(B3)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500(B3) + SZGH-S4T011(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T011(380V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03029.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500(B3) motor + SZGH-S4T011(380V) driver + 2500W/20Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0032"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T011(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 599411,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0033",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500(B35)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500(B35) + SZGH-S4T011(380V)",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T011(380V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35011.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500(B35) motor + SZGH-S4T011(380V) driver + 2500W/20Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0033"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T011(380V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 599411,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0034",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500-0822(B5)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500-0822(B5) + SZGH-S2T011 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500-0822(B5)) + Spindle Servo Driver (SZGH-S2T011 (220V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05012.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500-0822(B5) motor + SZGH-S2T011 (220V) driver + 2500W/20Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0034"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500-0822(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T011 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 672250,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0035",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500-0822(B3)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500-0822(B3) + SZGH-S2T011 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500-0822(B3)) + Spindle Servo Driver (SZGH-S2T011 (220V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03012.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500-0822(B3) motor + SZGH-S2T011 (220V) driver + 2500W/20Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0035"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500-0822(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T011 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 672250,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0036",
        "modelButtonLabel": "SZGH10-4-70-11/15-4-1500-0822(B35)",
        "modelNumber": "SZGH10-4-70-11/15-4-1500-0822(B35) + SZGH-S2T011 (220V)",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-4-70-11/15-4-1500-0822(B35)) + Spindle Servo Driver (SZGH-S2T011 (220V)) + Braking Resistor (2500W/20Ω) set. 11Kw,71NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35012.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH10-4-70-11/15-4-1500-0822(B35) motor + SZGH-S2T011 (220V) driver + 2500W/20Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0036"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH10-4-70-11/15-4-1500-0822(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T011 (220V)"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "103.5 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 672250,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 394498,
    "usdEstimate": 1399,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH10-2-35-5.5/7.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T5P5 ( 380V)) + Braking Resistor (1500W/26Ω) set. 5.5Kw,35NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05007.",
    "features": [
      "Complete factory-matched set: SZGH10-2-35-5.5/7.5-4-1500(B5) motor + SZGH-S4T5P5 ( 380V) driver + 1500W/26Ω braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0019"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH10-2-35-5.5/7.5-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T5P5 ( 380V)"
      },
      {
        "label": "Braking Resistor",
        "value": "1500W/26Ω"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "64 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  },
  {
    "id": "series-spindle-szgh13",
    "title": "SZGH13 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (15 kW – 22 kW)",
    "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B5) + SZGH-S4T015",
    "baseModelNumber": "SZGH13 Spindle Series",
    "seriesClubName": "SZGH13 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0037",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B5)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B5) + SZGH-S4T015",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T015) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05013.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B5) motor + SZGH-S4T015 driver + 2500W/20Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0037"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T015"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 778314,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0038",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B3)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B3) + SZGH-S4T015",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T015) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03013.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B3) motor + SZGH-S4T015 driver + 2500W/20Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0038"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T015"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 778314,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0039",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B35)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B35) + SZGH-S4T015",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T015) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35013.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B35) motor + SZGH-S4T015 driver + 2500W/20Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0039"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T015"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 778314,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0040",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B5)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B5) + SZGH-S2T015 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S2T015 (220V )) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP05014.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B5) motor + SZGH-S2T015 (220V ) driver + 2500W/20Ω braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0040"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T015 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920222,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0041",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B3)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B3) + SZGH-S2T015 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B3)) + Spindle Servo Driver (SZGH-S2T015 (220V )) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP03014.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B3) motor + SZGH-S2T015 (220V ) driver + 2500W/20Ω braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0041"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T015 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920222,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0042",
        "modelButtonLabel": "SZGH13-2-95-15/18.5-4-1500(B35)",
        "modelNumber": "SZGH13-2-95-15/18.5-4-1500(B35) + SZGH-S2T015 (220V )",
        "title": "SZGH Spindle Motor & Driver Set — 220V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B35)) + Spindle Servo Driver (SZGH-S2T015 (220V )) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 220V. Principal Code: SM0SP35014.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B35) motor + SZGH-S2T015 (220V ) driver + 2500W/20Ω braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (220V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0042"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-2-95-15/18.5-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S2T015 (220V )"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "220V"
          },
          {
            "label": "Complete Set Weight",
            "value": "126 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920222,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "220V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0043",
        "modelButtonLabel": "SZGH13-3-118-18.5/22-4-1500(B5)",
        "modelNumber": "SZGH13-3-118-18.5/22-4-1500(B5) + SZGH-S4T018",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-3-118-18.5/22-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T018) + Braking Resistor (1500W/26Ω*2) set. 18.5Kw,117NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05015.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-3-118-18.5/22-4-1500(B5) motor + SZGH-S4T018 driver + 1500W/26Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0043"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-3-118-18.5/22-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T018"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "144 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920659,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0044",
        "modelButtonLabel": "SZGH13-3-117-18.5/22-4-1500(B3)",
        "modelNumber": "SZGH13-3-117-18.5/22-4-1500(B3) + SZGH-S4T018",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-3-117-18.5/22-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T018) + Braking Resistor (1500W/26Ω*2) set. 18.5Kw,117NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03015.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-3-117-18.5/22-4-1500(B3) motor + SZGH-S4T018 driver + 1500W/26Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0044"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-3-117-18.5/22-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T018"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "144 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920659,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0045",
        "modelButtonLabel": "SZGH13-3-118-18.5/22-4-1500(B35)",
        "modelNumber": "SZGH13-3-118-18.5/22-4-1500(B35) + SZGH-S4T018",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-3-118-18.5/22-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T018) + Braking Resistor (1500W/26Ω*2) set. 18.5Kw,117NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35015.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-3-118-18.5/22-4-1500(B35) motor + SZGH-S4T018 driver + 1500W/26Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0045"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-3-118-18.5/22-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T018"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "144 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 920659,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0046",
        "modelButtonLabel": "SZGH13-4-140-22/30-4-1500(B5)",
        "modelNumber": "SZGH13-4-140-22/30-4-1500(B5) + SZGH-S4T022",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-4-140-22/30-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T022) + Braking Resistor (1500W/26Ω*2) set. 22Kw,140NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05016.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-4-140-22/30-4-1500(B5) motor + SZGH-S4T022 driver + 1500W/26Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0046"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-4-140-22/30-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T022"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "160 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1010485,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0047",
        "modelButtonLabel": "SZGH13-4-140-22/30-4-1500(B3)",
        "modelNumber": "SZGH13-4-140-22/30-4-1500(B3) + SZGH-S4T022",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-4-140-22/30-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T022) + Braking Resistor (1500W/26Ω*2) set. 22Kw,140NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03016.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-4-140-22/30-4-1500(B3) motor + SZGH-S4T022 driver + 1500W/26Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0047"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-4-140-22/30-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T022"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "160 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1010485,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0048",
        "modelButtonLabel": "SZGH13-4-140-22/30-4-1500(B35)",
        "modelNumber": "SZGH13-4-140-22/30-4-1500(B35) + SZGH-S4T022",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-4-140-22/30-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T022) + Braking Resistor (1500W/26Ω*2) set. 22Kw,140NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35016.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH13-4-140-22/30-4-1500(B35) motor + SZGH-S4T022 driver + 1500W/26Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0048"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH13-4-140-22/30-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T022"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "160 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1010485,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 778314,
    "usdEstimate": 2760,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH13-2-95-15/18.5-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T015) + Braking Resistor (2500W/20Ω) set. 15Kw,95NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05013.",
    "features": [
      "Complete factory-matched set: SZGH13-2-95-15/18.5-4-1500(B5) motor + SZGH-S4T015 driver + 2500W/20Ω braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0037"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH13-2-95-15/18.5-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T015"
      },
      {
        "label": "Braking Resistor",
        "value": "2500W/20Ω"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "126 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  },
  {
    "id": "series-spindle-szgh16",
    "title": "SZGH16 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (30 kW – 55 kW)",
    "modelNumber": "SZGH16-1-191-30/37-4-1500(B5) + SZGH-S4T030",
    "baseModelNumber": "SZGH16 Spindle Series",
    "seriesClubName": "SZGH16 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0049",
        "modelButtonLabel": "SZGH16-1-191-30/37-4-1500(B5)",
        "modelNumber": "SZGH16-1-191-30/37-4-1500(B5) + SZGH-S4T030",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-1-191-30/37-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T030) + Braking Resistor (1500W/26Ω*2) set. 30Kw,191NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05017.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-1-191-30/37-4-1500(B5) motor + SZGH-S4T030 driver + 1500W/26Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0049"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-1-191-30/37-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T030"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "275 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1528438,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0050",
        "modelButtonLabel": "SZGH16-1-191-30/37-4-1500(B3)",
        "modelNumber": "SZGH16-1-191-30/37-4-1500(B3) + SZGH-S4T030",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-1-191-30/37-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T030) + Braking Resistor (1500W/26Ω*2) set. 30Kw,191NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03017.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-1-191-30/37-4-1500(B3) motor + SZGH-S4T030 driver + 1500W/26Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0050"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-1-191-30/37-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T030"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "275 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1528438,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0051",
        "modelButtonLabel": "SZGH16-1-191-30/37-4-1500(B35)",
        "modelNumber": "SZGH16-1-191-30/37-4-1500(B35) + SZGH-S4T030",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-1-191-30/37-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T030) + Braking Resistor (1500W/26Ω*2) set. 30Kw,191NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35017.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-1-191-30/37-4-1500(B35) motor + SZGH-S4T030 driver + 1500W/26Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0051"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-1-191-30/37-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T030"
          },
          {
            "label": "Braking Resistor",
            "value": "1500W/26Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "275 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1528438,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0052",
        "modelButtonLabel": "SZGH16-2-235-37/45-4-1500(B5)",
        "modelNumber": "SZGH16-2-235-37/45-4-1500(B5) + SZGH-S4T037",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-2-235-37/45-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T037) + Braking Resistor (2.5KW/20Ω*2) set. 37Kw,235NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05018.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-2-235-37/45-4-1500(B5) motor + SZGH-S4T037 driver + 2.5KW/20Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0052"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-2-235-37/45-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T037"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "321 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1904963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0053",
        "modelButtonLabel": "SZGH16-2-235-37/45-4-1500(B3)",
        "modelNumber": "SZGH16-2-235-37/45-4-1500(B3) + SZGH-S4T037",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-2-235-37/45-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T037) + Braking Resistor (2.5KW/20Ω*2) set. 37Kw,235NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03018.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-2-235-37/45-4-1500(B3) motor + SZGH-S4T037 driver + 2.5KW/20Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0053"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-2-235-37/45-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T037"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "321 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1904963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0054",
        "modelButtonLabel": "SZGH16-2-235-37/45-4-1500(B35)",
        "modelNumber": "SZGH16-2-235-37/45-4-1500(B35) + SZGH-S4T037",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-2-235-37/45-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T037) + Braking Resistor (2.5KW/20Ω*2) set. 37Kw,235NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35018.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-2-235-37/45-4-1500(B35) motor + SZGH-S4T037 driver + 2.5KW/20Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0054"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-2-235-37/45-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T037"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "321 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1904963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0055",
        "modelButtonLabel": "SZGH16-3-286-45/55-4-1500(B5)",
        "modelNumber": "SZGH16-3-286-45/55-4-1500(B5) + SZGH-S4T045",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-3-286-45/55-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T045) + Braking Resistor (2500W/20Ω*2) set. 45Kw,286NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05019.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-3-286-45/55-4-1500(B5) motor + SZGH-S4T045 driver + 2500W/20Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0055"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-3-286-45/55-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T045"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "360 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2137774,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0056",
        "modelButtonLabel": "SZGH16-3-286-45/55-4-1500(B3)",
        "modelNumber": "SZGH16-3-286-45/55-4-1500(B3) + SZGH-S4T045",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-3-286-45/55-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T045) + Braking Resistor (2500W/20Ω*2) set. 45Kw,286NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03019.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-3-286-45/55-4-1500(B3) motor + SZGH-S4T045 driver + 2500W/20Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0056"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-3-286-45/55-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T045"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "360 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2137774,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0057",
        "modelButtonLabel": "SZGH16-3-286-45/55-4-1500(B35)",
        "modelNumber": "SZGH16-3-286-45/55-4-1500(B35) + SZGH-S4T045",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-3-286-45/55-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T045) + Braking Resistor (2500W/20Ω*2) set. 45Kw,286NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35019.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-3-286-45/55-4-1500(B35) motor + SZGH-S4T045 driver + 2500W/20Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0057"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-3-286-45/55-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T045"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "360 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2137774,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0058",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500(B5)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500(B5) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05020.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500(B5) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0058"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2166207,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0059",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500(B3)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500(B3) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03020.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500(B3) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0059"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2166207,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0060",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500(B35)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500(B35) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35020.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500(B35) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0060"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2180697,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0061",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500 (B5) (6000RPM)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500 (B5) (6000RPM) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500 (B5) (6000RPM)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05021.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500 (B5) (6000RPM) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0061"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500 (B5) (6000RPM)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1915242,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0062",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500(B3) (6000RPM)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500(B3) (6000RPM) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500(B3) (6000RPM)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03021.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500(B3) (6000RPM) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0062"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500(B3) (6000RPM)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1915242,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0063",
        "modelButtonLabel": "SZGH16-4-350-55/75-4-1500(B35) (6000RPM)",
        "modelNumber": "SZGH16-4-350-55/75-4-1500(B35) (6000RPM) + SZGH-S4T055",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-4-350-55/75-4-1500(B35) (6000RPM)) + Spindle Servo Driver (SZGH-S4T055) + Braking Resistor (2500W/20Ω*2) set. 55Kw,350NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35021.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH16-4-350-55/75-4-1500(B35) (6000RPM) motor + SZGH-S4T055 driver + 2500W/20Ω*2 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0063"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH16-4-350-55/75-4-1500(B35) (6000RPM)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T055"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*2"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 1915242,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0064",
        "modelButtonLabel": "SZGH6-8-573-60/75-4-1000(B5)",
        "modelNumber": "SZGH6-8-573-60/75-4-1000(B5) + SZGH-S4T060",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH6-8-573-60/75-4-1000(B5)) + Spindle Servo Driver (SZGH-S4T060) + Braking Resistor (2500W/20Ω*4) set. 60Kw,573NM,max speed 5000RPM,rated speed1000RPM 380V. Principal Code: SM0SP05022.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH6-8-573-60/75-4-1000(B5) motor + SZGH-S4T060 driver + 2500W/20Ω*4 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0064"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH6-8-573-60/75-4-1000(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T060"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2725209,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0065",
        "modelButtonLabel": "SZGH6-8-573-60/75-4-1000(B3)",
        "modelNumber": "SZGH6-8-573-60/75-4-1000(B3) + SZGH-S4T060",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH6-8-573-60/75-4-1000(B3)) + Spindle Servo Driver (SZGH-S4T060) + Braking Resistor (2500W/20Ω*4) set. 60Kw,573NM,max speed 5000RPM,rated speed1000RPM 380V. Principal Code: SM0SP03022.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH6-8-573-60/75-4-1000(B3) motor + SZGH-S4T060 driver + 2500W/20Ω*4 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0065"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH6-8-573-60/75-4-1000(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T060"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2725209,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0066",
        "modelButtonLabel": "SZGH6-8-573-60/75-4-1000(B35)",
        "modelNumber": "SZGH6-8-573-60/75-4-1000(B35) + SZGH-S4T060",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH6-8-573-60/75-4-1000(B35)) + Spindle Servo Driver (SZGH-S4T060) + Braking Resistor (2500W/20Ω*4) set. 60Kw,573NM,max speed 5000RPM,rated speed1000RPM 380V. Principal Code: SM0SP35022.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH6-8-573-60/75-4-1000(B35) motor + SZGH-S4T060 driver + 2500W/20Ω*4 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0066"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH6-8-573-60/75-4-1000(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T060"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2743165,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 1528438,
    "usdEstimate": 5420,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH16-1-191-30/37-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T030) + Braking Resistor (1500W/26Ω*2) set. 30Kw,191NM,max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05017.",
    "features": [
      "Complete factory-matched set: SZGH16-1-191-30/37-4-1500(B5) motor + SZGH-S4T030 driver + 1500W/26Ω*2 braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0049"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH16-1-191-30/37-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T030"
      },
      {
        "label": "Braking Resistor",
        "value": "1500W/26Ω*2"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "275 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  },
  {
    "id": "series-spindle-szgh18",
    "title": "SZGH18 Spindle Series — Complete Spindle Motor, Driver & Resistor Set (75 kW – 132 kW)",
    "modelNumber": "SZGH18-3-477-75/90-4-1500(B5) + SZGH-S4T075",
    "baseModelNumber": "SZGH18 Spindle Series",
    "seriesClubName": "SZGH18 Spindle Series",
    "seriesVariants": [
      {
        "id": "prod-spindle-set-sp0067",
        "modelButtonLabel": "SZGH18-3-477-75/90-4-1500(B5)",
        "modelNumber": "SZGH18-3-477-75/90-4-1500(B5) + SZGH-S4T075",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-3-477-75/90-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T075) + Braking Resistor (2500W/20Ω*4) set. 75Kw,478NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP05023.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-3-477-75/90-4-1500(B5) motor + SZGH-S4T075 driver + 2500W/20Ω*4 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0067"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-3-477-75/90-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T075"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "488 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3100818,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0068",
        "modelButtonLabel": "SZGH18-3-477-75/90-4-1500(B3)",
        "modelNumber": "SZGH18-3-477-75/90-4-1500(B3) + SZGH-S4T075",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-3-477-75/90-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T075) + Braking Resistor (2500W/20Ω*4) set. 75Kw,478NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP03023.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-3-477-75/90-4-1500(B3) motor + SZGH-S4T075 driver + 2500W/20Ω*4 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0068"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-3-477-75/90-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T075"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "488 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3100818,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0069",
        "modelButtonLabel": "SZGH18-3-477-75/90-4-1500(B35)",
        "modelNumber": "SZGH18-3-477-75/90-4-1500(B35) + SZGH-S4T075",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-3-477-75/90-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T075) + Braking Resistor (2500W/20Ω*4) set. 75Kw,478NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP03024.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-3-477-75/90-4-1500(B35) motor + SZGH-S4T075 driver + 2500W/20Ω*4 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0069"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-3-477-75/90-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T075"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "488 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3100818,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0070",
        "modelButtonLabel": "SZGH18-4-573-90/110-4-1500(B5)",
        "modelNumber": "SZGH18-4-573-90/110-4-1500(B5) + SZGH-S4T090",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-4-573-90/110-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T090) + Braking Resistor (2500W/20Ω*4) set. 90Kw,573NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP05024.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-4-573-90/110-4-1500(B5) motor + SZGH-S4T090 driver + 2500W/20Ω*4 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0070"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-4-573-90/110-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T090"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2912963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0071",
        "modelButtonLabel": "SZGH18-4-573-90/110-4-1500(B3)",
        "modelNumber": "SZGH18-4-573-90/110-4-1500(B3) + SZGH-S4T090",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-4-573-90/110-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T090) + Braking Resistor (2500W/20Ω*4) set. 90Kw,573NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP03025.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-4-573-90/110-4-1500(B3) motor + SZGH-S4T090 driver + 2500W/20Ω*4 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0071"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-4-573-90/110-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T090"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2912963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0072",
        "modelButtonLabel": "SZGH18-4-573-90/110-4-1500(B35)",
        "modelNumber": "SZGH18-4-573-90/110-4-1500(B35) + SZGH-S4T090",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-4-573-90/110-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T090) + Braking Resistor (2500W/20Ω*4) set. 90Kw,573NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP35023.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-4-573-90/110-4-1500(B35) motor + SZGH-S4T090 driver + 2500W/20Ω*4 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0072"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-4-573-90/110-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T090"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 2912963,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0073",
        "modelButtonLabel": "SZGH18-5-700-110/132-4-1500(B5)",
        "modelNumber": "SZGH18-5-700-110/132-4-1500(B5) + SZGH-S4T110",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-5-700-110/132-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T110) + Braking Resistor (2500W/20Ω*4) set. 110Kw,700NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05025.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-5-700-110/132-4-1500(B5) motor + SZGH-S4T110 driver + 2500W/20Ω*4 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0073"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-5-700-110/132-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T110"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3241944,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0074",
        "modelButtonLabel": "SZGH18-5-700-110/132-4-1500(B3)",
        "modelNumber": "SZGH18-5-700-110/132-4-1500(B3) + SZGH-S4T110",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-5-700-110/132-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T110) + Braking Resistor (2500W/20Ω*4) set. 110Kw,700NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03026.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-5-700-110/132-4-1500(B3) motor + SZGH-S4T110 driver + 2500W/20Ω*4 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0074"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-5-700-110/132-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T110"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3241944,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0075",
        "modelButtonLabel": "SZGH18-5-700-110/132-4-1500(B35)",
        "modelNumber": "SZGH18-5-700-110/132-4-1500(B35) + SZGH-S4T110",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-5-700-110/132-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T110) + Braking Resistor (2500W/20Ω*4) set. 110Kw,700NM,max speed 8000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35024.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-5-700-110/132-4-1500(B35) motor + SZGH-S4T110 driver + 2500W/20Ω*4 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0075"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-5-700-110/132-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T110"
          },
          {
            "label": "Braking Resistor",
            "value": "2500W/20Ω*4"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 3256434,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0076",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500(B5)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500(B5) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP05026.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500(B5) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0076"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 9122539,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0077",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500(B3)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500(B3) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500(B3)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP03027.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500(B3) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0077"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 9122539,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0078",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500(B35)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500(B35) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500(B35)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 6000RPM,rated speed1500RPM 380V. Principal Code: SM0SP35025.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500(B35) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0078"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 9137029,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      },
      {
        "id": "prod-spindle-set-sp0079",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500-4500RPM(B5)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500-4500RPM(B5) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B5 (Flange Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500-4500RPM(B5)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP05027.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500-4500RPM(B5) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0079"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500-4500RPM(B5)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B5 (Flange Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 6019650,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b5.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B5 Flange)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B5 Flange"
      },
      {
        "id": "prod-spindle-set-sp0080",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500-4500RPM(B3)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500-4500RPM(B3) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B3 (Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500-4500RPM(B3)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP03028.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500-4500RPM(B3) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B3 (Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0080"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500-4500RPM(B3)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B3 (Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 6019650,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B3 Foot"
      },
      {
        "id": "prod-spindle-set-sp0081",
        "modelButtonLabel": "SZGH18-6-840-132/160-4-1500-4500RPM(B35)",
        "modelNumber": "SZGH18-6-840-132/160-4-1500-4500RPM(B35) + SZGH-S4T132",
        "title": "SZGH Spindle Motor & Driver Set — 380V B35 (Flange + Foot Mount)",
        "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-6-840-132/160-4-1500-4500RPM(B35)) + Spindle Servo Driver (SZGH-S4T132) + Braking Resistor (2.5KW/20Ω*6) set. 132KW,840NM, max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP35026.",
        "subcategory": "Spindle servo motor",
        "features": [
          "Complete factory-matched set: SZGH18-6-840-132/160-4-1500-4500RPM(B35) motor + SZGH-S4T132 driver + 2.5KW/20Ω*6 braking resistor",
          "B35 (Flange + Foot Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
          "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
          "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
        ],
        "specs": [
          {
            "label": "SAP Code",
            "value": "SP0081"
          },
          {
            "label": "Spindle Motor",
            "value": "SZGH18-6-840-132/160-4-1500-4500RPM(B35)"
          },
          {
            "label": "Matched Driver",
            "value": "SZGH-S4T132"
          },
          {
            "label": "Braking Resistor",
            "value": "2.5KW/20Ω*6"
          },
          {
            "label": "Mounting Type",
            "value": "B35 (Flange + Foot Mount)"
          },
          {
            "label": "Input Voltage",
            "value": "380V"
          },
          {
            "label": "Complete Set Weight",
            "value": "673 kg"
          }
        ],
        "compatibility": [
          "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
          "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
          "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
        ],
        "price": 6034140,
        "images": [
          "/products/spindle-motor-drive/spindle-motor-b3.jpg"
        ],
        "imageLabels": [
          "Spindle Motor (B3/B35 Foot)"
        ],
        "defaultImageIndex": 0,
        "stockCount": 0,
        "inStock": false,
        "voltageOption": "380V",
        "mountingOption": "B35 Dual"
      }
    ],
    "category": "Spindle Motors",
    "subcategory": "Spindle servo motor",
    "price": 3100818,
    "usdEstimate": 10996,
    "inStock": false,
    "stockStatus": "Pre-Order",
    "stockCount": 0,
    "warranty": "1 Year Official SZGH Pakistan Warranty",
    "defaultImageIndex": 0,
    "images": [
      "/products/spindle-motor-drive/spindle-motor-b5.jpg"
    ],
    "imageLabels": [
      "Spindle Motor (B5 Flange)"
    ],
    "description": "Complete matched SZGH Spindle Servo Motor (SZGH18-3-477-75/90-4-1500(B5)) + Spindle Servo Driver (SZGH-S4T075) + Braking Resistor (2500W/20Ω*4) set. 75Kw,478NM,max speed 4500RPM,rated speed1500RPM 380V. Principal Code: SM0SP05023.",
    "features": [
      "Complete factory-matched set: SZGH18-3-477-75/90-4-1500(B5) motor + SZGH-S4T075 driver + 2500W/20Ω*4 braking resistor",
      "B5 (Flange Mount) heavy-duty asynchronous AC spindle servo motor (380V)",
      "High-torque low-speed cutting with rigid tapping, C-axis spindle orientation & up to 8,000 RPM",
      "Direct plug-and-play compatibility with SZGH CNC Lathe & VMC Milling Controllers"
    ],
    "specs": [
      {
        "label": "SAP Code",
        "value": "SP0067"
      },
      {
        "label": "Spindle Motor",
        "value": "SZGH18-3-477-75/90-4-1500(B5)"
      },
      {
        "label": "Matched Driver",
        "value": "SZGH-S4T075"
      },
      {
        "label": "Braking Resistor",
        "value": "2500W/20Ω*4"
      },
      {
        "label": "Mounting Type",
        "value": "B5 (Flange Mount)"
      },
      {
        "label": "Input Voltage",
        "value": "380V"
      },
      {
        "label": "Complete Set Weight",
        "value": "488 kg"
      }
    ],
    "compatibility": [
      "SZGH CNC Lathe Controllers (880TC, 1080TC, 990TDb/c, 1000TDb/c, 1500TDb/c)",
      "SZGH CNC Milling & VMC Controllers (880MC, 1080MC, 990MDb/c, 1000MDb/c/cb, 1500MDb/c/cb)",
      "CNC Turning Centers, Vertical Machining Centers (VMCs) & Retrofitting"
    ]
  }
];
