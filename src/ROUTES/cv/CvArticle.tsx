import CvSection from "./CvSection";
import "../../CVCSS/CVArticle-Styles.css"
import { Accordion } from "react-bootstrap";

function CvArticle( {xmlData}: { xmlData: Element} ){
  
  return(
    <Accordion defaultActiveKey="0">
      {
        Array.from( xmlData.querySelectorAll( "section" ) )
					.map( section => <CvSection section={section} key={section.getAttribute("xml:id")}/> )
      }
    </Accordion>
  )
}

export default CvArticle;