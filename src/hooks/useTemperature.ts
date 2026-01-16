'use client';

import { useState, useEffect } from 'react';

interface TemperatureData {
    temp: number;
    location: string;
    loading: boolean;
    error: string | null;
}

// Mock data for coldest locations in Poland
const COLD_SPOTS = [
    { name: 'Suwałki', lat: 54.1, lon: 22.93 },
    { name: 'Zakopane', lat: 49.29, lon: 19.95 },
    { name: 'Białystok', lat: 53.13, lon: 23.16 },
    { name: 'Olsztyn', lat: 53.78, lon: 20.49 },
];

export function useTemperature() {
    const [data, setData] = useState<TemperatureData>({
        temp: -4,
        location: 'Suwałki, PL',
        loading: true,
        error: null,
    });

    useEffect(() => {
        async function fetchTemperature() {
            try {
                // Using Open-Meteo API (free, no API key needed)
                const promises = COLD_SPOTS.map(async (spot) => {
                    const response = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m`
                    );
                    const data = await response.json();
                    return {
                        name: spot.name,
                        temp: data.current?.temperature_2m ?? null,
                    };
                });

                const results = await Promise.all(promises);
                const validResults = results.filter((r) => r.temp !== null);

                if (validResults.length > 0) {
                    // Find the coldest location
                    const coldest = validResults.reduce((prev, curr) =>
                        curr.temp < prev.temp ? curr : prev
                    );

                    setData({
                        temp: Math.round(coldest.temp),
                        location: `${coldest.name}, PL`,
                        loading: false,
                        error: null,
                    });
                }
            } catch (err) {
                // Fallback to mock data on error
                setData({
                    temp: -4,
                    location: 'Suwałki, PL',
                    loading: false,
                    error: 'Using cached data',
                });
            }
        }

        fetchTemperature();

        // Refresh every 30 minutes
        const interval = setInterval(fetchTemperature, 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    return data;
}

export default useTemperature;
