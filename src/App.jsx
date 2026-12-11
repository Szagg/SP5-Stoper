import { useEffect, useRef, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css'

const STORAGE_KEY = 'stopwatch';

function loadInitialStopwatchState() {
  const defaultState = {
    seconds: 0,
    laps: [],
  };

  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (!savedRaw) {
      return defaultState;
      }

    const parsed = JSON.parse(savedRaw);
    const restoredSeconds =
      typeof parsed?.seconds === 'number' && !Number.isNaN(parsed.seconds)
        ? parsed.seconds
         : 0;
    const restoredLaps = Array.isArray(parsed?.laps) ? parsed.laps : [];

    console.log(
      `Przywrócono: ${restoredSeconds} s, okrążeń: ${restoredLaps.length}`
    );

    return {
      seconds: restoredSeconds,
      laps: restoredLaps,
    };
  } catch {
    return defaultState;
  }
}

export default function App() {
  const [initialState] = useState(loadInitialStopwatchState);
  const [seconds, setSeconds] = useState(initialState.seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(initialState.laps);

  const intervalRef = useRef(null);

  const persistStopwatchState = (nextSeconds, nextLaps) => {
    const payload = {
      seconds: nextSeconds,
      laps: nextLaps,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  };

  const clearTimerInterval = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!isRunning) {
      clearTimerInterval();
      return undefined;
    }

    intervalRef.current = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      clearTimerInterval();
    };
  }, [isRunning]);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const handleStop = () => {
    if (isRunning) {
      setIsRunning(false);
      clearTimerInterval();
      persistStopwatchState(seconds, laps);
    }
  };

  const handleLap = () => {
    const updatedLaps = [...laps, seconds];
    setLaps(updatedLaps);
    console.log(updatedLaps);
    persistStopwatchState(seconds, updatedLaps);
  };

  const handleReset = () => {
    setIsRunning(false);
    clearTimerInterval();
    const resetSeconds = 0;
    const resetLaps = [];
    setSeconds(resetSeconds);
    setLaps(resetLaps);
    console.log(resetLaps);
    persistStopwatchState(resetSeconds, resetLaps);
  };

  const handleClearStorage = () => {
    setIsRunning(false);
    clearTimerInterval();
    localStorage.removeItem(STORAGE_KEY);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
  };

  return (
    <main className="container py-5">
     
          <div>
              <div className="card-body p-4">
                 <h2 className="h2 mb-3">Stoper</h2>

                <h1 className="display-3 mb-4">{seconds} s</h1>

              <div
                className="btn-group mb-4"
                role="group"
                aria-label="Sterowanie stoperem"
              >




                  <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleStart}
                  disabled={isRunning}
                >


                  Start
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleStop}
                  disabled={!isRunning}
                >


                  Stop
                 </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleReset}
                  disabled={isRunning}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={handleLap}
                  disabled={!isRunning}
                >
                  Okrążenie
                </button>
              </div>

              <div className="mb-4">
                <h3 className="h5 mb-2">Okrążenia</h3>
                <ol className="list-group list-group-numbered">
                  {laps.map((lapTime, index) => (
                    <li key={index} className="list-group-item">
                           
                           {lapTime} s
                    </li>
                  ))}
                </ol>
              </div>

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={handleClearStorage}
              >
                Wyczyść pamięć
              </button>
            </div>
          </div>
      
      
    </main>
  );
}








