export default () => {

	const MIN = 10;
	const Max = 90;

	const viewPortWidth = document.body.clientWidth;
	const viewPortHeight = document.body.clientHeight;

	const x = viewPortWidth / 2 * Math.random();
	const y = viewPortHeight / 2 * Math.random();

	return <div
		className='bg'
		style={{
			width: '50%',
			height: '70%',
			top: `30%`,
			left: `10%`,
			backgroundColor: 'red',
		}}
	>
		{viewPortWidth}
		<br/>
		{viewPortHeight}
	</div>
}