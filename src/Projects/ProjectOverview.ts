type ProjectItem = {
    title: string,
    description: string,
    stack: string,
    video: string,
    projLink: string
}

export const ProjectItems: ProjectItem[] = [
    {
        title: 'outfit builder + wardrobe',
        description: "building an authenticated React platform for interactive outfit creation.",
        stack: "react, tailwind, supabase, tanstack query",
        video: "./demos/outfitbuilder-demo.mp4",
        projLink: "https://outfitplanner-two.vercel.app/"
    },
    {
        title: "crypto price ticker + dummy trade mechanism",
        description: "aggregates data, handles high-frequency price updates, and batch UI updates",
        stack: "react, typescript, zustand, websockets",
        video: "./demos/cryptoticker-demo.mp4",
        projLink: "https://price-ticker-three.vercel.app/"
    }
]