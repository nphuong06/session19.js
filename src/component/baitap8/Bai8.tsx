import React, { useReducer, useState } from "react";
type State = {
    loading: boolean;
    success: boolean;
    error: string | null;
};

type Action =
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS" }
    | { type: "LOGIN_ERROR"; payload: string };
const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "LOGIN_START":
            return { loading: true, success: false, error: null };
        case "LOGIN_SUCCESS":
            return { loading: false, success: true, error: null };
        case "LOGIN_ERROR":
            return { loading: false, success: false, error: action.payload };
        default:
            return state;
    }
};

const LoginForm: React.FC = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [state, dispatch] = useReducer(reducer, {
        loading: false,
        success: false,
        error: null,
    });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });
        setTimeout(() => {
            if (username === "admin" && password === "123") {
                dispatch({ type: "LOGIN_SUCCESS" });
            } else {
                dispatch({ type: "LOGIN_ERROR", payload: "Sai username hoặc password" });
            }
        }, 1500);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}> Đăng nhập</h2>
            <form onSubmit={handleLogin} style={styles.form}>
                <input
                    type="text"
                    placeholder="Tên người dùng"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />
                <button type="submit" style={styles.button} disabled={state.loading}>
                    Đăng nhập
                </button>
            </form>
            {state.loading && <p style={{ color: "orange" }}> Đang đăng nhập...</p>}
            {state.success && <p style={{ color: "green" }}> Đăng nhập thành công!</p>}
            {state.error && <p style={{ color: "red" }}> {state.error}</p>}
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
    },
    title: {
        marginBottom: "20px",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    input: {
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
    },
    button: {
        padding: "10px",
        borderRadius: "5px",
        border: "none",
        backgroundColor: "#007bff",
        color: "#fff",
        cursor: "pointer",
    },
};

export default LoginForm;
