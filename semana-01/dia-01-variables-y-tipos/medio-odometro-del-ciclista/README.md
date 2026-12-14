# Cyclist's Odometer

Prints distance (km and miles), duration (hours and minutes) and average speed from two input constants.

## Formulas

- `millas = Math.round(km * 0.621371 * 100) / 100`
- `horas = Math.floor(minutos / 60)`
- `minutosRestantes = minutos % 60`
- `velocidad = Math.round((km / (minutos / 60)) * 10) / 10`

## Assumptions

- `km >= 0`
- `minutos` is a positive integer
- No input validation is performed.

## Expected output

| km | minutos | stdout |
|----|---------|--------|
| 42.5 | 125 | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` |
| 10 | 60 | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` |
| 0 | 45 | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` |

## Complexity

O(1) time and space: the script always performs the same fixed number of calculations and stores the same number of values, regardless of the input distance or duration.

## Run

```bash
node semana-01/dia-01-variables-y-tipos/medio-odometro-del-ciclista/index.js
```
