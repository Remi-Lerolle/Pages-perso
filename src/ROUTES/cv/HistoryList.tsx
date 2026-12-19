import HistoryItem from "./HistoryItem";
import { isElement } from "../../utlis/helpers";

function HistoryList({history, sectionId}: {history: Element; sectionId: string}) {

	const items = history.childNodes;
	console.log( "--historylist" )

	return (
		<div className="history-list" >
			<div className="history-stroke" />
			{
				Array.from(items).map((item, index) => {
					if ( isElement(item) ){
						return <HistoryItem
							key={`${sectionId}-${index}-historyitem`}
							item={item}
						/>
					}
				}
				)
			}
		</div>
	)
}

export default HistoryList;