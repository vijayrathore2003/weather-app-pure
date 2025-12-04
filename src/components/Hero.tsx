import { CircularProgress } from "@mui/material"
import type { IWeatherData } from "../types/weather.types"
import WeatherWidgets from "./WeatherWidgets"

interface IProps {
    city: string
    data: IWeatherData | null
    loading: boolean
    error: string | null
}


function Hero({ city, data, loading, error }: IProps) {
    return (
        <div className="w-[80%] h-full p-[3vh]">

            <div className="w-full flex justify-evenly border-2 rounded-2xl shadow-2xl h-[70%] bg-transparent backdrop-blur-md" >

                {
                    error ?
                        <div className="flex flex-col justify-center h-full w-full">
                            <div className="error-msg self-center">{error}</div>
                            <div className="error-msg self-center">Try again...</div>
                        </div>
                        :
                        <>
                            <div className="w-1/2  h-full flex justify-center items-center">
                                <img src={data?.current.condition.icon} alt="sun" className="h-40 w-40" />
                            </div>

                            <div className="w-1/2  h-full flex flex-col justify-center gap-3">

                                <h6>Today</h6>
                                <h2 className="font-extrabold text-3xl">
                                    {
                                        loading ? <CircularProgress /> :
                                            city ? city : "Search City"
                                    }
                                </h2>

                                <p>
                                    Temperature: {
                                        loading ? <CircularProgress /> : data?.current?.temp_c + " `C"
                                    }
                                </p>

                                <p>{loading ? <CircularProgress /> : data?.current?.condition?.text}</p>

                            </div>
                        </>
                }

            </div>

            <div className="flex justify-center gap-[6vw] -mt-10 ">
                {
                    Array(4).fill(null).map((_, i) =>
                        <WeatherWidgets dayData={data?.forecast.forecastday[i]} />
                    )
                }
            </div>
        </div>
    )
}

export default Hero