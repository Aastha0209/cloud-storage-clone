import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav
            style={{
                backgroundColor: "#2563eb",
                padding: "15px 25px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white",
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
    );
}

export default Navbar;