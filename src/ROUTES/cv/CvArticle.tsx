import CvSection from "./CvSection";
import "../../CVCSS/CVArticle-Styles.css"
import ArticleTitle from "./ArticleTitle";

function CvArticle( {xmlData}: { xmlData: Element} ){
  
	const articleTitle = xmlData.querySelector( 'article info title' )
  return <>
		{
			articleTitle && <ArticleTitle title={articleTitle} />
		}
		{
			Array.from( xmlData.querySelectorAll( "section" ) )
				.map( (section, index) => <CvSection 
					section={section} 
					key={section.getAttribute("xml:id")}
					index={index}
				/> )
		}
	</>
}

export default CvArticle;