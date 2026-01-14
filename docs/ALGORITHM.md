# Vietnamese Lunar Calendar Algorithm

This document explains the algorithm used to convert between Gregorian (Solar) and Vietnamese Lunar calendar dates.

## Overview

The Vietnamese lunar calendar is based on the Chinese lunisolar calendar system, with calculations adjusted for the Vietnam timezone (UTC+7).

## Key Concepts

### 1. Julian Day Number (JDN)

Julian Day Number is a continuous count of days since the beginning of the Julian Period. It's used as an intermediate representation for date calculations.

### 2. New Moon

The lunar month begins at the new moon. The algorithm calculates the exact time of new moons to determine month boundaries.

### 3. Solar Longitude

The sun's position along the ecliptic is divided into 12 segments of 30° each, corresponding to the 12 zodiac signs. This is used to determine the lunar months.

### 4. Leap Month

A lunar year typically has 12 months, but approximately every 3 years, a 13th month (leap month) is added to keep the lunar calendar aligned with the solar year.

## Main Functions

### `convertSolar2Lunar(day, month, year, timezone)`

Converts a Gregorian date to Vietnamese lunar date.

**Parameters:**
- `day`: Day of month (1-31)
- `month`: Month (1-12)
- `year`: Year
- `timezone`: Timezone offset in hours (default: 7 for Vietnam)

**Returns:**
```javascript
{
  day: <lunar day>,
  month: <lunar month>,
  year: <lunar year>,
  leap: <0 or 1, indicating leap month>
}
```

### `convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap, timezone)`

Converts a Vietnamese lunar date to Gregorian date.

**Parameters:**
- `lunarDay`: Lunar day (1-30)
- `lunarMonth`: Lunar month (1-12)
- `lunarYear`: Lunar year
- `lunarLeap`: 1 if leap month, 0 otherwise
- `timezone`: Timezone offset in hours (default: 7)

**Returns:**
```javascript
{
  day: <solar day>,
  month: <solar month>,
  year: <solar year>
}
```

## Algorithm Steps

### Solar to Lunar Conversion

1. Convert the solar date to Julian Day Number
2. Find the new moon day closest to the given date
3. Determine the lunar month 11 (the month containing the winter solstice)
4. Calculate the offset from month 11 to find the current lunar month
5. Check for leap months in the lunar year
6. Adjust the lunar month and year accordingly

### Lunar to Solar Conversion

1. Find the lunar month 11 for the given lunar year
2. Calculate the offset from month 11 to the target lunar month
3. Account for leap months if present
4. Find the new moon day for the calculated month
5. Add the lunar day offset to get the Julian Day Number
6. Convert back to Gregorian date

## References

The algorithm is based on the Vietnamese lunar calendar calculation rules documented at:
https://honguyenviet.com/amlich/calrules.html

## Accuracy

The algorithm is accurate for dates between 1900 and 2100. Outside this range, accuracy may decrease due to astronomical variations.
