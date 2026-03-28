/* @refresh reload */
import "solid-devtools"
import { render } from "solid-js/web"
import App from "./App"
import "./index.css"

async function bootstrap() {
    render(() => <App />, document.getElementById("root") as HTMLElement)
}

bootstrap()
