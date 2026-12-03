import { ProjectItems } from "../ProjectOverview"
const ProjectsPage = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col space-y-6 max-w-md">
        {ProjectItems && (ProjectItems.map((item) =>
          <div className="border border-gray-500 rounded-2xl overflow-hidden md:col-span-2">
            <video autoPlay loop muted playsInline controls className="w-full h-auto">
              <source src={item.video} type="video/mp4" />
              Your browser does not support video tag
            </video>
            <div className="space-y-4 p-4">
              <a href={item.projLink} target="_blank" rel="noopener noreferrer" className="section-header hover:underline">{item.title}</a>
              <p>{item.description}</p>
              <p>{item.stack}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
