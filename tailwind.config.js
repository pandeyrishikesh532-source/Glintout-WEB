/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#00C4B4", // Teal from design
                secondary: "#0F2942", // Navy from design
                "primary-hover": "#00A89A",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // Assuming Inter or similar
            },
        },
    },
    plugins: [],
}
