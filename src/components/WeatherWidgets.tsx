import { useState } from "react"
import type { IForecastday } from "../types/weather.types"

interface IProps {
    dayData: IForecastday | undefined
}
function WeatherWidgets({ dayData }: IProps) {

    

    return (
        <div className={`rounded-4xl z-5 hover:cursor-pointer border-2 px-5 py-2 flex flex-col items-center bg-amber-50 `} >

            <p>{dayData?.date || "0000-00-00"}</p>
            <i><img src={dayData?.day.condition.icon ?? "/sun-icon-8582.png"} alt="sun" className="h-10 w-10" /></i>
            <p>{dayData?.day.avgtemp_c ?? '0 `C'}</p>

        </div>
    )
}

export default WeatherWidgets