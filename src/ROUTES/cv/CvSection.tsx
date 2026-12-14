import React, { type ReactNode } from "react";
import HistoryList from "./HistoryList";
import { Accordion, Card } from "react-bootstrap";
import { useAccordionButton } from 'react-bootstrap/AccordionButton';
import hexagone from '../../IMG/hexagone.svg';
import Para from "./Para";
import ItemizedList from "./ItemizedList";

function CvSection(props: {	section: Element, index: number }) {

	const section = props.section;
	const index = props.index;

	const id = section.getAttribute("xml:id");
	const title = section.querySelector("title")?.textContent;
	const titleFirstLetter = title?.charAt(0);
	const titleReminder = title?.substring(1);

	const childNodes = section.childNodes

	return (
		<Card className="cvSection CVcard">
			<Card.Header className="CVcard-header">
				<CustomToggle eventKey={index.toString()} >
					<img src={hexagone} alt="hexagone" className="hexagone" />
					<span className="section-title__First-letter">{titleFirstLetter}</span>
					<span className="section-title__reminding-letters" >{titleReminder}</span>
				</CustomToggle>
			</Card.Header>

			<Accordion.Collapse eventKey={index.toString()} >
				<Card.Body className="CVcard-body">
				{
					Array.from(childNodes).map( (node, nodeIndex) => {	

						if( node.nodeType === 1 ){

							if ( node.nodeName === 'simpara' ){
								return <Para para={(node as Element)} key={`${title}-${index}-${nodeIndex}`} /> 
							}

							if( node.nodeName === 'itemizedlist' ){
								const role = (node as Element).getAttribute('role');
								if( role && role === 'history' ){
									return <HistoryList history={node} sectionId={id} key={`${title}-${index}-${nodeIndex}`}/>
								}

								return <ItemizedList list={node as Element}  key={`${title}-${index}-${nodeIndex}`}/>

							}
						}
					})
				}
				</Card.Body>
			</Accordion.Collapse>
		</Card>
	)
}

function CustomToggle({ children, eventKey }: {children: ReactNode; eventKey: string}) {
	const decoratedOnClick = useAccordionButton( eventKey, () => { ; }
	);

	return (
		<button
			type="button"
			className="text-start bg-white border-0"
			onClick={decoratedOnClick}
		>
			{children}
		</button>
	);
}

export default CvSection;