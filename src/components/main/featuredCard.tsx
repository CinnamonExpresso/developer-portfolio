export default function FeaturedCard({title, desc, button_txt}:{title:string,desc:string,button_txt:string}){
    return(
        <div className="featured-card">
            <h3>{title}</h3>
            <p>
              {desc}
            </p>
            <a href="/projects">{button_txt} →</a>
          </div>
    )
}