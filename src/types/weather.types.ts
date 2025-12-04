
export interface IHourData {
    "time_epoch": number,
    "time": Date,
    "temp_c": number,
    "temp_f": number,
    "is_day": number,
    "condition": {
        "text": string,
        "icon": string,
        "code": number
    },
    "feelslike_c": number,
    "feelslike_f": number,
    "heatindex_c": number,
    "heatindex_f": number,
    "dewpoint_c": number,
    "dewpoint_f": number,
    "will_it_rain": number,
    "chance_of_rain": number,
    "will_it_snow": number,
    "chance_of_snow": number,
    "vis_km": number,
    "vis_miles": number,
    "gust_mph": number,
    "gust_kph": number,
    "uv": number,
    "short_rad": number,
    "diff_rad": number,
    "dni": number,
    "gti": number
}

export interface IWeatherData {
    "location": {
        "name": string,
        "region": string,
        "country": string,
        "lat": number,
        "lon": number,
        "tz_id": string,
        "localtime_epoch": number,
        "localtime": Date
    },
    "current": {
        "last_updated_epoch": number,
        "last_updated": Date,
        "temp_c": number,
        "is_day": number,
        "condition": {
            "text": string,
            "icon": string,
            "code": number
        }
    },
    "forecast": {
        "forecastday": IForecastday[]
    }
}

export interface IForecastday {
    "date": string,
    "date_epoch": number,
    "day": {
        "daily_will_it_rain": number,
        "avgtemp_c": string
        "daily_will_it_snow": number,
        "condition": {
            "text": string,
            "icon": string,
            "code": number
        }
    },
    "hour": IHourData[]
}

