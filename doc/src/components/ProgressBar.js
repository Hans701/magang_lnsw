import React from 'react'

const ProgressBar = ({progress}) => {
    const [style, setStyle] = React.useState({});
	
	setTimeout(() => {
		const newStyle = {
			opacity: 1,
			width: `${progress}%`
		}
		
		setStyle(newStyle);
	}, 200);
  return (
        <div  className="progress">
			<div className="progress-done" style={style}>
				{progress}%
			</div>
		</div>  
    )
}

export default ProgressBar