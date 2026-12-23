import { useContext, useEffect, useState } from 'react';

import Bg from '../../components/Bg';
import XMLdataFr from "../../XMLDATA/cv-rl-fr.xml?raw";
import XMLdataEn from "../../XMLDATA/cv-rl-en.xml?raw";
import { Container, Button } from 'react-bootstrap';
import CvArticle from './CvArticle';
import { LangContext } from '../../App'
import i18n from '../../Translation/i18n.js';
import CVPDFfr from "../../IMG/cv_Remi_Lerolle-fr.pdf"
import CVPDFen from "../../IMG/cv_Remi_Lerolle-en.pdf"

function parseXmlFromString ( xmlString: string ){

	const doc = new DOMParser().parseFromString( xmlString, 'application/xml' );
	const parserError = doc.querySelector('parsererror');
	if( parserError ){
		throw new Error ('Invalid XML');
	}

	return doc.querySelector( 'article' );

}

export default function Cv() {

	const lang = useContext(LangContext);
	const [xmlData, setXMLData] = useState<HTMLElement | null>(
		parseXmlFromString( lang === "fr" ? XMLdataFr : XMLdataEn )
	)

	i18n.changeLanguage(lang)

	useEffect(() => {

		const t = parseXmlFromString( lang === "fr" ? XMLdataFr : XMLdataEn )

		if ( t ){
			setXMLData( t );
		}

	}, [lang])

	return (
		<>
			<Bg />
			<Container className="cvArticle">
				{ xmlData && <CvArticle xmlData={xmlData} /> }
				<a href={lang === "fr" ? CVPDFfr : CVPDFen} 
					target='_blank' 
					rel="noreferrer"
				>
					<Button variant='outline-primary'>PDF</Button>
				</a>
			</Container>
		</>
	)
}