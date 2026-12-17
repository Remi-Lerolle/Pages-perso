import React from "react";
import HistoryItem from "./HistoryItem";
import { Accordion, Card } from "react-bootstrap";

function HistoryList(props) {
	const history = props.history;
	const sectionId = props.sectionId;
	const items = history.querySelectorAll("listitem");

	return (
		<div className="history-list" >
			<div className="history-stroke" />
			{
				Array.from(items).map((item, index) => {
					return <HistoryItem
						key={`${props.sectionId}-${index}-historyitem`}
						item={item}
					/>
				}
				)
			}
		</div>
	)
}

export default HistoryList;