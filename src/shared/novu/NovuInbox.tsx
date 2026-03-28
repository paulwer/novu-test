import { Component, createEffect, createSignal, on, onCleanup, Show } from "solid-js"
import { useNovu } from "./useNovu"

const NovuInbox: Component = () => {
    const { subscriberInput, novuUI } = useNovu()
    const [mountElement, setMountElement] = createSignal<HTMLDivElement | null>(null)

    let mountedNovuUI: ReturnType<typeof novuUI> = null

    createEffect(
        on([mountElement, subscriberInput, novuUI], ([element, subscriber, nextNovuUI]) => {
            if (!element || !subscriber || !nextNovuUI) {
                return
            }

            if (mountedNovuUI === nextNovuUI) {
                return
            }

            if (mountedNovuUI) {
                mountedNovuUI.unmountComponent(element)
                mountedNovuUI.unmount()
                element.innerHTML = ""
            }

            nextNovuUI.mountComponent({
                name: "Inbox",
                element,
            })

            mountedNovuUI = nextNovuUI
        }),
    )

    onCleanup(() => {
        const element = mountElement()
        if (mountedNovuUI && element) {
            mountedNovuUI.unmountComponent(element)
        }
        mountedNovuUI?.unmount()
        mountedNovuUI = null
    })

    return (
        <Show when={subscriberInput()}>
            <div ref={setMountElement} />
        </Show>
    )
}

export default NovuInbox