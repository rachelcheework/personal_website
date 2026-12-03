import { Name, Description, Experience } from "../AboutMe"
const AboutPage = () => {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col space-y-6 max-w-md">
        {/* <h4>{Name}</h4> */}
        <p className="text-justify">{Description}</p>

        <div className="flex flex-col space-y-6">
          <h2>Experience</h2>
          {Experience && (Experience.map((item) =>
            <div className="">
              <h3>{item.company}</h3>
              <div className="flex w-full justify-between">
                <p>{item.title}</p>
                <p>{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AboutPage
