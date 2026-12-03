export const Name = 'Rachel Chee';
export const Description = "I'm a software engineer with a background in quality engineering, most interested in building thoughtful, intuitive web experiences. I've spent the past few years understanding how software works, how it breaks, and what makes it better. These days, I'm especially drawn to frontend development, where I get to combine problem-solving with creativity. I enjoy turning ideas into things people can actually use, experimenting with new technologies, and learning along the way. Outside of coding, you'll probably find me exploring new places, hunting for good food, or picking up another hobby. Always happy to connect, collaborate, or just have a chat!";

type ExperienceItem = {
    title: string,
    company: string,
    time: string
}
export const Experience: ExperienceItem[] = [
    {
        title: "Senior Development Analyst",
        company: "Standard Chartered Bank",
        time: '09/23 - Present'
    },

    {
        title: "Process Integration Engineer",
        company: "Micron",
        time: '09/22 - 02/23'
    },

]