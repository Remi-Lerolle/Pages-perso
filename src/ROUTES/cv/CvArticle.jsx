import React from "react";
import CvSection from "./CvSection";
import "../../CVCSS/CVArticle-Styles.css"
import { Accordion } from "react-bootstrap";

function CvArticle(props){
  const xml=props.xmlResponse;
  if (!xml){
    return;
  }
  const sectionsList = xml.querySelectorAll( "section" ); 
  
  return(
    <Accordion defaultActiveKey="0">
      {
        Array.from(sectionsList).map( section => {
          return <CvSection section={section} key={section.getAttribute("xml:id")}/>
        })
      }
    </Accordion>
  )
}

export default CvArticle;