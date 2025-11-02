import ScoreCard from "../components/scoreCard";
import ScoreCardHeader from "../components/scoreCardHeader";
import "./scorePage.css";

const ScorePage: React.FC = () => {
  const arr = [1, 2, 3, 4, 5, 6, 7,8 ,9];

  const l = arr.map((e, index) => (
    <div key={index}>
      <ScoreCard num={e} />
    </div>
  ));
  return (

    <>
    <div>
        <ScoreCardHeader />
        </div>
      <div className="big_box">{l}</div>
      </>
  );
};

export default ScorePage;

