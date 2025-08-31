import Creating from "./Creating"
import './Creating.css'

const Show = ({ ShowingDetails }) => {
  return (
    <div >
      {ShowingDetails.map((eachUser) => (
        <Creating key={eachUser.id} EachDetails={eachUser} />
      ))}
    </div>
  );
};

export default Show;
