import style from '../../_components/project/style.module.css'
import Project from '@/components/project'

export default function Projecting() {

   const projects = [
    {
      title1: "Jomor",
      title2: "Design",
      src: "jomor_design.jpeg"
    },
    {
      title1: "La",
      title2: "Grange",
      src: "la_grange.jpeg"
    },
    {
      title1: "Deux Huit",
      title2: "Huit",
      src: "deux_huit_huit.jpeg"
    },
    {
      title1: "Nothing",
      title2: "Design Studio",
      src: "nothing_design_studio.png"
    },
    {
      title1: "Mambo",
      title2: "Mambo",
      src: "mambo_mambo.jpeg"
    }
  ]

  return (
    <main className="flex pt-7  mb-3">
      <div className="h-[10%] w-full space-y-8 bg-white text-black items-center justify-center">
        <p>Featured Work</p>
          {
            projects.map( project => {
              return < Project project={project}/>
            })
          }
      </div>
    </main>
  )
}