import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import SemaforoHolder from "./SemaforoHolder";
import Light from "./SemaforoLight.jsx";

//create your first component
const Home = () => {
	return (
		<div className="text-center">

         <SemaforoHolder/>

		</div>
	);
};

export default Home;