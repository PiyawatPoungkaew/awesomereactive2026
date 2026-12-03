import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("0");
  const [result, setResult] = useState("Normal");

  console.log("STATE : ", weight, height, bmi, result);

  const onPressButton = () => {
    console.log("Calculate button is pressed!!!");
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const output = w / ((h / 100) * (h / 100));

    if (isNaN(output)) {
      setBmi("0");
      setResult("-");
      return;
    }

    let text = "";
    if (output < 18.5) {
      text = "Underweight";
    } else if (output < 25) {
      text = "Normal";
    } else if (output < 30) {
      text = "Overweight";
    } else if (output < 35) {
      text = "Obese";
    } else {
      text = "Extremely Obese";
    }

    setBmi(output.toFixed(2));
    setResult(text);
  };

  return (
    <View>
      {/* แถวที่ 1 */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your weight"
          value={weight}
          onChangeText={(text) => setWeight(text)}
        />
      </View>

      {/* แถวที่ 2 */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your height"
          value={height}
          onChangeText={(text) => setHeight(text)}
        />
      </View>

      {/* แถวที่ 3 */}
      <View style={{ flexDirection: "row", marginVertical: 20 }}>
        <View
          style={{
            backgroundColor: "white",
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ fontSize: 20 }}>{bmi}</Text>
        </View>
        <View
          style={{
            backgroundColor: "white",
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: 10,
          }}
        >
          <Text style={{ fontSize: 20 }}>{result}</Text>
        </View>
      </View>

      {/* แถวที่ 4 */}
      <Button title="Calculate" onPress={onPressButton} />
    </View>
  );
}