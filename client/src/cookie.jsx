import { useCookies } from "react-cookie";
import { Navigate, Outlet } from "react-router-dom";
import { TOKEN, USERID } from "./comman";

export default function Cookie() {
    const [cookies] = useCookies([TOKEN,USERID]);
    // console.log(cookies[TOKEN])
    // console.log(cookies[USERID])
    if (!cookies[TOKEN]  || !cookies[USERID]) {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
}