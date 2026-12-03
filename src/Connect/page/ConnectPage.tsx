import { ConnectLinks } from "./ConnectLinks"

const ConnectPage = () => {
  return (
    <div className="flex flex-col items-center space-y-3">
      {ConnectLinks && (ConnectLinks.map((item)=>
        <a href={item.link} target="_blank" rel="noopener noreferrer">{item.platform}</a>
      ))}
    </div>
  )
}

export default ConnectPage
