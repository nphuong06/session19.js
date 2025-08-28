import React, { useRef } from "react";

const ScrollToSection: React.FC = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const scrollToTarget = () => {
        targetRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div style={{ fontFamily: "Arial" }}>
            <div style={{ position: "sticky", top: 0, backgroundColor: "#f0f0f0", padding: "10px", textAlign: "center", zIndex: 10 }}>
                <button
                    onClick={scrollToTarget}
                    style={{
                        padding: "10px 20px",
                        fontSize: "16px",
                        cursor: "pointer",
                        borderRadius: "5px",
                        border: "none",
                        backgroundColor: "#007BFF",
                        color: "#fff",
                    }}
                >
                    Đi tới phần nội dung
                </button>
            </div>
            <div>
                {[...Array(20)].map((_, idx) => (
                    <p key={idx}>
                        Đây là nội dung giả lập để tạo khoảng cách cho trang. Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.
                    </p>
                ))}
            </div>
            <div
                ref={targetRef}
                style={{
                    height: "300px",
                    backgroundColor: "#ffeb3b",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "24px",
                    fontWeight: "bold",
                    margin: "20px 0",
                }}
            >
                Đây là phần nội dung mục tiêu
            </div>
            <div>
                {[...Array(20)].map((_, idx) => (
                    <p key={idx}>
                        Đây là nội dung giả lập để tạo khoảng cách cho trang. Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.
                    </p>
                ))}
            </div>
        </div>
    );
};

export default ScrollToSection;