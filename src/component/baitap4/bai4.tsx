import React, { useState } from "react";

const RegistrationForm: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
    const validate = () => {
        const newErrors: { name?: string; email?: string } = {};

        if (!name.trim()) {
            newErrors.name = "Trường này là bắt buộc";
        }

        if (!email.trim()) {
            newErrors.email = "Trường này là bắt buộc";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Email không hợp lệ";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            alert("Gửi thành công");
            setName("");
            setEmail("");
            setErrors({});
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "Arial" }}>
            <h2>Đăng ký thông tin</h2>
            <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: "10px" }}>
                    <label>
                        Họ tên
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={validate} 
                            placeholder="Nhập họ tên..."
                            style={{ display: "block", width: "100%", padding: "5px" }}
                        />
                    </label>
                    {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={validate} 
                            placeholder="example@gmail.com"
                            style={{ display: "block", width: "100%", padding: "5px" }}
                        />
                    </label>
                    {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
                </div>
                <button type="submit" disabled={Object.keys(errors).length > 0}>
                    Gửi
                </button>
            </form>
        </div>
    );
};

export default RegistrationForm;
