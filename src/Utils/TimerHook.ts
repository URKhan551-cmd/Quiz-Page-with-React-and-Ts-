import { useState, useEffect, useCallback } from "react";


export const useTimer = (seconds: number, onTimeUp: () => void) => { 
    const [time, setTime] = useState(seconds);

    // Bug 3: Wrap onTimeUp in useCallback to prevent 
    // infinite re-renders since it's used in useEffect
    const stableOnTimeUp = useCallback(onTimeUp, []);
    
    useEffect(() => {
        if (time === 0) {
         stableOnTimeUp();
         return
        };
        const timer = setTimeout(() => {
            setTime((t) => t - 1);
        }, 1000);
        return clearTimeout(timer);

    }, [time, stableOnTimeUp])

    const reset = () => setTime(seconds);
    return { time, reset };
}