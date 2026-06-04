import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
    const [analytics, setAnalytics] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/files/analytics", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setAnalytics(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#f5f7fa",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* Navbar */}
            <nav
                style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    padding: "15px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <h2>Cloud Storage</h2>

                <div>
                    <Link
                        to="/dashboard"
                        style={{
                            color: "white",
                            marginRight: "20px",
                            textDecoration: "none",
                        }}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/upload"
                        style={{
                            color: "white",
                            marginRight: "20px",
                            textDecoration: "none",
                        }}
                    >
                        Upload
                    </Link>

                    <Link
                        to="/files"
                        style={{
                            color: "white",
                            marginRight: "20px",
                            textDecoration: "none",
                        }}
                    >
                        My Files
                    </Link>

                    <button
                        onClick={logout}
                        style={{
                            padding: "8px 15px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                        }}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <div style={{ padding: "30px" }}>
                <h1>Dashboard</h1>

                <p>
                    Welcome to your personal cloud storage.
                </p>

                {analytics && (
                    <div
                        style={{
                            display: "flex",
                            gap: "20px",
                            marginTop: "30px",
                        }}
                    >
                        <div
                            style={{
                                background: "white",
                                padding: "25px",
                                borderRadius: "10px",
                                boxShadow:
                                    "0 2px 10px rgba(0,0,0,0.1)",
                                minWidth: "220px",
                            }}
                        >
                            <h3>Total Files</h3>
                            <h1>{analytics.totalFiles}</h1>
                        </div>

                        <div
                            style={{
                                background: "white",
                                padding: "25px",
                                borderRadius: "10px",
                                boxShadow:
                                    "0 2px 10px rgba(0,0,0,0.1)",
                                minWidth: "220px",
                            }}
                        >
                            <h3>Storage Used</h3>
                            <h1>
                                {analytics.totalStorageMB} MB
                            </h1>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;