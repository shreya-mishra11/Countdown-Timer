import { useState, useRef, useEffect } from "react";

const INITIALTIMER = "00";

const useTimer = () => {
  const [timer, setTimer] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const intervalRef = useRef(null);

  const startHandler = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        let { hours, minutes, seconds } = prev;

        let totalSeconds =
          parseInt(hours || "0") * 3600 +
          parseInt(minutes || "0") * 60 +
          parseInt(seconds || "0");

        if (totalSeconds <= 0) {
          clearInterval(intervalRef.current);
          return { hours: "00", minutes: "00", seconds: "00" };
        }

        totalSeconds--;

        const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
          2,
          "0"
        );
        const s = String(totalSeconds % 60).padStart(2, "0");

        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);
  };

  const resetHandler = () => {
    clearInterval(intervalRef.current);
    setTimer({
      hours: "",
      minutes: "",
      seconds: "",
    });
  };

  const onChangeHandler = (field, value) => {
    setTimer((prev) => ({
      ...prev,
      [field]: Number(value),
    }));
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return { timer, resetHandler, startHandler, onChangeHandler };
};

export default useTimer;
