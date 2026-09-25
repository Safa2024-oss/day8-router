import {Link} from 'react-router-dom' ;

function HomePage () {
    return(
        < div className="page"> 
        <h1> hello this is me safa 
            i am trying to learn react from the begining
        </h1>
        <p> this is the home page </p>
        <Link to="/details">go to details to know more </Link>
        </div>




    );
}
export default HomePage ;