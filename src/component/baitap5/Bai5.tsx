import React, { useState } from "react";

const RandomQuote: React.FC = () => {
    const quotes: string[] = [
        "Học, học nữa, học mãi.",
        "Thất bại là mẹ thành công",
        "Không gì là không thể.",
        "Kiến tha lâu đầy tổ",
        "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau",
    ];
    const [currentQuote, setCurrentQuote] = useState<string>(
        "Không gì là không thể."
    );
    const getRandomQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setCurrentQuote(quotes[randomIndex]);
    };

    return (
        <div
            style={{
                maxWidth: "500px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                textAlign: "center",
                fontFamily: "Arial",
            }}
        >
            <h2>Câu nói truyền cảm hứng hôm nay:</h2>
            <p style={{ fontStyle: "italic", margin: "20px 0", fontSize: "18px" }}>
                "{currentQuote}"
            </p>
            <button
                onClick={getRandomQuote}
                style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer",
                    borderRadius: "5px",
                    backgroundColor: "#007BFF",
                    color: "#fff",
                    border: "none",
                }}
            >
                Lấy câu nói mới
            </button>
        </div>
    );
};

export default RandomQuote;