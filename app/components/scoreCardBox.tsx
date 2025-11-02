import React from "react";
import { Input, Field, Label } from "@fluentui/react-components";
import "./styles/scoreCardBox_style.css"

export interface IScoreCardBoxProps {
  value: [number, number];
  disabled?: boolean;
  numberPoule: number
}

const ScoreCardBox: React.FC<IScoreCardBoxProps> = ({ value, numberPoule}) => {
  const box_class = getBoxClass(value);
  const input_class = getInputClass(value);
  const PouleNum = numberPoule;
  const isBox = isBoxNumber(value); 
  const isFirst = isFirstBox(value);
  const boxNum = getSingleNumber(value);


  return (
    <>
    { isBox ? (
      <Label className={box_class}>
      {boxNum}
      </Label>


    ): isFirst ? (
      <Label className={box_class}>
        Poule: {PouleNum}
      </Label>
    ):
    (
    <div className={box_class}>
      <Field className={input_class}>
        <Input disabled={false}  value={value.toString()}/>
      </Field>
    </div>
    )}
    </>
  );
};

export default ScoreCardBox;

function getBoxClass(value: [number, number]) {
  if (value[0] === 0 && value[1] !== 0) return "box name";
  if (value[0] === 0 && value[1] === 0) return "box first";
  if (value[1] === 0) return "box number";
  if (value[0] !== value[1]) return "box high";
  if (value[0] === value[1]) return "box low";
}

function getInputClass(value: [number, number]) {
  if (value[0] === 0 && value[1] !== 0) return "input-name";
  if (value[0] === 0 && value[1] === 0) return "input-first";
  if (value[1] === 0) return "input-number";
  if (value[0] !== value[1]) return "input-high";
  if (value[0] === value[1])return "input-low";
}


function isBoxNumber(value: [number, number]){
    let cssClass = getBoxClass(value)
    if (cssClass == "box number"){
        return true;
    }
    return false;
}

function getSingleNumber(value: [number, number]){    
    return value[0].toString();
}

function isFirstBox(value: [number , number]){
    let cssClass = getBoxClass(value);
    if (cssClass == "box first"){
        return true;
    }
    return false;


}
