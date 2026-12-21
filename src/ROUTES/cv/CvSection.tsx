import { type ReactNode } from "react";
/* Bootstrap */
import { Accordion, Card } from "react-bootstrap";
import { useAccordionButton } from 'react-bootstrap/AccordionButton';
import HistoryList from "./HistoryList";
import hexagone from '../../IMG/hexagone.svg';
import Para from "./Para";
import ItemizedList from "./ItemizedList";
import { isElement } from "../../utlis/helpers";

function CvSection(props: {	section: Element, index: number }) {

	const section = props.section;
	const index = props.index;

	const id = section.getAttribute("xml:id");
	const title = section.querySelector("title")?.textContent;
	const titleFirstLetter = title?.charAt(0);
	const titleReminder = title?.substring(1);

	const childNodes = section.childNodes

	return  <Accordion defaultActiveKey="0">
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

						if( isElement( node ) ){

							if ( node.nodeName === 'simpara' ){
								return <Para para={ node } key={`${title}-${index}-${nodeIndex}`} /> 
							}

							{/* 
								TO DO:
								Merge ItemizedList and HistoryList
							*/}
							if( node.nodeName === 'itemizedlist' ){
								const role = node.getAttribute( 'role' );
								if( role && role === 'history' ){
									return <HistoryList 
										history={node} 
										sectionId={id || ''} 
										key={`${title}-${index}-${nodeIndex}`}
										/>
								}

								return <ItemizedList list={node}  key={`${title}-${index}-${nodeIndex}`}/>

							}
						}
					})
				}
				</Card.Body>
			</Accordion.Collapse>
		</Card>
	</Accordion>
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