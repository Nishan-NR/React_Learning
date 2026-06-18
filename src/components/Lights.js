import { useState } from "react";
function Lights(){
    const [isLightOn, setIsLightOn] = useState(false);

    // const toggleLight = () => {
    //     setIsLightOn(!isLightOn);
    // };
    return (
        <>
        <h2> Is light on or off</h2>
        {isLightOn ? "Light is on " : "Light is off "}

        <button onClick={ () => setIsLightOn (!isLightOn)}>Light </button>
        </>
    )

}
export default Lights;