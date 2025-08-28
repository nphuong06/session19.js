import React, { useState, useEffect } from "react";

const KeyTracker: React.FC = () => {
    const [keyPressed, setKeyPressed] = useState<string>("");

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            setKeyPressed(event.key.toUpperCase()); 
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []); 

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontFamily: "Arial",
            }}
        >
            <h2>Phím bạn vừa nhấn:</h2>
            <div
                style={{
                    fontSize: "100px",
                    fontWeight: "bold",
                    marginTop: "20px",
                    color: "#007BFF",
                }}
            >
                {keyPressed}
            </div>
        </div>
    );
};

export default KeyTracker;