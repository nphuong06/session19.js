import React, { useMemo } from "react";

const Header: React.FC = () => {
    return (
        <header>
            <h1>My Themed App</h1>
        </header>
    );
};

const Content: React.FC = () => {
    const theme: "light" | "dark" = "light"; 
    const style = useMemo(
        () => ({
            padding: "20px",
            backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
            color: theme === "light" ? "#000" : "#fff",
            minHeight: "100px",
            marginTop: "10px",
        }),
        [theme]
    );

    return (
        <div style={style}>
            Đây là phần nội dung chính của ứng dụng.<br />
            Theme hiện tại: {theme.toUpperCase()}
        </div>
    );
};
const App: React.FC = () => {
    return (
        <div>
            <Header />
            <Content />
        </div>
    );
};

export default App;
