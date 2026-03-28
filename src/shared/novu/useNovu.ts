import { NovuUI } from "@novu/js/ui" // we import the UI directly from the CDN to avoid bundling it with our code, this avoids a dependecie conflix, which we were not able to resolve with vite
import { createMemo } from "solid-js"

const applicationIdentifier = "xxx"
const novuApiUrl = "https://xxx"
const novuSocketUrl = "wss://xxx"

export function useNovu() {

    const subscriberInput = createMemo(() => {


        return {
            subscriberId: 'xxx',
            subscriberHash: 'xxx',
            key: `xxx:xxx`,
        }
    })

    const novuUI = createMemo(() => {
        const subscriber = subscriberInput()
        if (!subscriber) return null

        return new NovuUI({
            options: {
                applicationIdentifier,
                subscriber: subscriber.subscriberId,
                subscriberHash: subscriber.subscriberHash,
                backendUrl: novuApiUrl,
                socketUrl: novuSocketUrl,
            },
        })
    })

    return {
        subscriberInput,
        novuUI,
    }
}
