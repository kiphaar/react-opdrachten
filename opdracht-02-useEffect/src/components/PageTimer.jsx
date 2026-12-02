import { useEffect, useState } from "react";

const PageTimer = () => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, []);

    useEffect(() => {
        document.title = `Je bent er al ${seconds} seconden!`;
    }, [seconds]);

    return (
        <p>Je bent al {seconds} seconden op deze pagina.</p>
    );
};

export default PageTimer;