import React, { useState, useEffect} from "react";

function TimeComponent(){
    const [second, setSecond] = useState(0);

    useEffect(() => {
        const intervalid = setInterval(() => {
            console.log("setInterval execured");
            setSecond(prevSecond => prevSecond+1);
        }, 1000)

        return () => {
            console.log("Time to stop");
            clearInterval(intervalid);
        };

    }, []);

    return(
        <div>
            <h1>
                Seconds : {second}
            </h1>
        </div>
    );
}

export default TimeComponent