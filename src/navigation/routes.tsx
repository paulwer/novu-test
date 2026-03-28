import { Route, Router } from "@solidjs/router"
import AppLayout from "../components/app/layout/AppLayout"
import Home from "../pages/home/Home"

export default function Routes() {
    return (
        <Router>
            <Route
                path="/"
                component={() => (
                    <AppLayout>
                        <Home />
                    </AppLayout>
                )}
            />
        </Router>
    )
}
