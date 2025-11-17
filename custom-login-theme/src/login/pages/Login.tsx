import { memo } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default memo(function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { url } = kcContext;

    return (
        <Template {...{ kcContext, i18n, doUseDefaultCss, classes }} headerNode={null}>
            <div
                style={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px"
                }}
            >
                <div
                    style={{
                        background: "white",
                        padding: "24px",
                        borderRadius: "16px",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        width: "100%",
                        maxWidth: "400px",
                        textAlign: "center"
                    }}
                >
                    <h2 style={{ color: "#333", marginBottom: "10px" }}>Custom Login</h2>
                    <p style={{ color: "#666", marginBottom: "30px" }}>Demo SSO với Keycloak</p>

                    <form action={url.loginAction} method="post">
                        <div style={{ marginBottom: "15px", textAlign: "left" }}>
                            <label style={{ display: "block", marginBottom: "5px" }}>Username</label>
                            <input
                                type="text"
                                name="username"
                                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}
                                required
                            />
                        </div>
                        <div style={{ marginBottom: "20px", textAlign: "left" }}>
                            <label style={{ display: "block", marginBottom: "5px" }}>Password</label>
                            <input
                                type="password"
                                name="password"
                                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "#667eea",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                fontWeight: "600",
                                cursor: "pointer"
                            }}
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </Template>
    );
});
