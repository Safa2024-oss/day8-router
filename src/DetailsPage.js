import {Link} from 'react-router-dom' ;

function DetailsPage () {
    return (
        <div className=" page deatils ">
            <h1>Details page</h1>
            <p> younnavigate here !</p>
            <Link to="/">go back home </Link>
        </div>

    );
}
export default DetailsPage ;