import { useNavigate } from "@solidjs/router"
import { Component, JSX, Show, createSignal } from "solid-js"
import NovuInbox from "../../../shared/novu/NovuInbox"

interface AppLayoutProps {
    children: JSX.Element | JSX.Element[]
}

const AppLayout: Component<AppLayoutProps> = (props) => {
    const [open, setOpen] = createSignal(false)
    const navigate = useNavigate()

    return (
        <div class="min-h-screen bg-gray-50">
            <header class="bg-white shadow">
                <div class="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <h1 class="text-lg font-semibold text-gray-900">
                        Trustgigs
                    </h1>

                    <div class="flex items-center gap-3">
                        <div class="relative">
                            <button
                                class="flex items-center gap-2 px-3 py-1 border rounded bg-white text-sm"
                            >
                                <span class="font-medium">Test 1</span>
                                <svg
                                    class="w-4 h-4"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div>
                            <button
                                class="flex items-center gap-2 px-3 py-1 border rounded bg-white text-sm"
                                onClick={() => navigate(`/contract/list`)}
                            >
                                <span class="font-medium">Test 2</span>
                            </button>
                        </div>

                        <NovuInbox />

                        <div class="relative">
                            <button
                                class="flex items-center gap-2 px-3 py-1 border rounded bg-white text-sm"
                                onClick={() => setOpen(!open())}
                            >
                                <span class="font-medium">
                                    Test 3
                                </span>
                                <svg
                                    class="w-4 h-4"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                            </button>

                            <Show when={open()}>
                                <div class="absolute right-0 mt-2 w-56 bg-white border rounded shadow-lg z-20">
                                    <ul class="py-1">
                                        <li>
                                            <button
                                                class="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                                onClick={() => {
                                                    setOpen(false)
                                                    navigate(`/profile`)
                                                }}
                                            >
                                                Profil anzeigen
                                            </button>
                                        </li>

                                        <li>
                                            <button
                                                class="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                            >
                                                Abmelden
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </Show>
                        </div>
                    </div>
                </div>
            </header>
            <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {props.children}
            </main>
        </div>
    )
}

export default AppLayout
