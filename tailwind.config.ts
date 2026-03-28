export default {
    content: ["./src/**/*.{html,js,jsx,ts,tsx}"],

    theme: {
        extend: {
            colors: {
                red: "#BF1007",
                salmon: "#FBAF9F",
                primary: "#000080",
                tertiary: "#0F0521",
                black: "#0F0521",
                candy: "#FEC87E",
                marshmallow: "#D3BCFA",
                gunmetal: "#676171",
                "light-marshmallow": "#F3ECFE",
                sky: "#B6CDF5",
                "light-sky": "#EDF3FD",
                sand: "#F8F4F0",
                darkstone: "#8583E2",
                grape: "#BFE4AF",
                parmesan: "#FCE271",
                "light-candy": "#FFEED7",
                "light-parmesan": "#FEF7D7",
                "light-grape": "#EDF7E8",
                "light-menthol": "#E6F9F4",
                "light-mint": "#A9DFE9",
                lavender: "#ECEFFD",
                olive: "#DEDF92",
                menthol: "#ABEBDB",
                mint: "#A9DFE9",
            },

            fontSize: {
                "desktop-large": [
                    "60px",
                    { lineHeight: "75px", fontWeight: "700" },
                ],
                "desktop-medium": [
                    "46px",
                    { lineHeight: "58px", fontWeight: "800" },
                ],
                "mobile-large": [
                    "32px",
                    { lineHeight: "48px", fontWeight: "700" },
                ],
                "headline-large": [
                    "28px",
                    { lineHeight: "40px", fontWeight: "700" },
                ],
                "headline-medium": [
                    "24px",
                    { lineHeight: "36px", fontWeight: "700" },
                ],
                "headline-small": [
                    "21px",
                    { lineHeight: "34px", fontWeight: "700" },
                ],
                "title-large": [
                    "21px",
                    { lineHeight: "34px", fontWeight: "700" },
                ],
                "title-medium": [
                    "18px",
                    { lineHeight: "30px", fontWeight: "700" },
                ],
                "title-small": [
                    "16px",
                    { lineHeight: "24px", fontWeight: "700" },
                ],
                "body-large": [
                    "18px",
                    { lineHeight: "30px", fontWeight: "400" },
                ],
                "body-medium": [
                    "16px",
                    { lineHeight: "24px", fontWeight: "400" },
                ],
                "body-small": [
                    "14px",
                    { lineHeight: "20px", fontWeight: "400" },
                ],
                "label-large": [
                    "14px",
                    { lineHeight: "20px", fontWeight: "700" },
                ],
                "label-medium": [
                    "12px",
                    { lineHeight: "16px", fontWeight: "400" },
                ],
                "label-small": [
                    "11px",
                    { lineHeight: "16px", fontWeight: "400" },
                ],
            },
            fontFamily: {
                lexend: ["Lexend"],
            },

            backgroundImage: {
                "landing-page-orchestra":
                    "url('https://upload.wikimedia.org/wikipedia/commons/2/20/Seattle_Symphony_Orchestra_on_stage_in_Benaroya_Hall.jpg')",
            },
        },
    },

    plugins: [],
}
