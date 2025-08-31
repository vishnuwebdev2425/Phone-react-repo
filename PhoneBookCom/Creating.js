import './Creating.css' 
const Creating = ({ EachDetails }) => {
  const { name, number } = EachDetails;
  return (
    <div>      
      <div className="dd">
        <div className='mm'>
             <h1>{name}</h1>

        </div>
        <div className='nn'>
            <h1>{number}</h1>

        </div>
       
      </div>
    </div>
  );
};

export default Creating;
