import { useState } from "react";
import {
    Link,
    useNavigate,
} from "react-router-dom";
import API from "../services/api";

function Register() {
    const [username, setUsername] =
        useState("");
    const [email, setEmail] =
        useState("");
    const [password, setPassword] =
        useState("");
    const [message, setMessage] =
        useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/auth/register",
                {
                    username,
                    email,
                    password,
                }
            );

            setMessage(
                response.data.message
            );

            setTimeout(() => {
                navigate("/");
            }, 1500);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                    "Registration failed"
            );
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Register</h1>

            <form onSubmit={handleRegister}>
                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) =>
                            setUsername(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <button type="submit">
                    Register
                </button>
            </form>

            <p>{message}</p>

            <p>
                Already have an account?{" "}
                <Link to="/">
                    Login
                </Link>
            </p>
        </div>
    );
}

export default Register;